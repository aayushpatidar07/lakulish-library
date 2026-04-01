"""
Membership and Subscription routes
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, User, MembershipPlan, Subscription, Payment
from datetime import datetime, timedelta
import uuid

subscription_bp = Blueprint('subscription', __name__, url_prefix='/api/subscriptions')

@subscription_bp.route('/plans', methods=['GET'])
def get_plans():
    """Get all membership plans"""
    try:
        plans = MembershipPlan.query.filter_by(is_active=True).all()
        return jsonify({
            'plans': [plan.to_dict() for plan in plans]
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@subscription_bp.route('/current', methods=['GET'])
@jwt_required()
def get_current_subscription():
    """Get current subscription for user"""
    try:
        user_id = get_jwt_identity()
        subscription = Subscription.query.filter_by(user_id=user_id, is_active=True).first()
        
        if not subscription:
            return jsonify({'message': 'No active subscription', 'subscription': None}), 200
        
        return jsonify({
            'subscription': subscription.to_dict()
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@subscription_bp.route('/create', methods=['POST'])
@jwt_required()
def create_subscription():
    """Create new subscription"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        if not data.get('plan_id'):
            return jsonify({'message': 'Missing plan_id'}), 400
        
        # Check if plan exists
        plan = MembershipPlan.query.get(data['plan_id'])
        if not plan:
            return jsonify({'message': 'Plan not found'}), 404
        
        # Deactivate old subscriptions
        Subscription.query.filter_by(user_id=user_id, is_active=True).update({'is_active': False})
        
        # Create new subscription
        start_date = datetime.utcnow()
        end_date = start_date + timedelta(days=plan.duration_days)
        
        subscription = Subscription(
            user_id=user_id,
            plan_id=plan.id,
            start_date=start_date,
            end_date=end_date,
            is_active=True,
            payment_status='pending'
        )
        
        db.session.add(subscription)
        db.session.commit()
        
        return jsonify({
            'message': 'Subscription created successfully',
            'subscription': subscription.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500

@subscription_bp.route('/<int:subscription_id>/renew', methods=['POST'])
@jwt_required()
def renew_subscription(subscription_id):
    """Renew existing subscription"""
    try:
        user_id = get_jwt_identity()
        subscription = Subscription.query.get(subscription_id)
        
        if not subscription or subscription.user_id != user_id:
            return jsonify({'message': 'Subscription not found'}), 404
        
        plan = subscription.plan
        
        # Create new subscription starting from end date or now
        start_date = max(subscription.end_date, datetime.utcnow())
        end_date = start_date + timedelta(days=plan.duration_days)
        
        # Deactivate old subscription
        subscription.is_active = False
        db.session.commit()
        
        # Create new subscription
        new_subscription = Subscription(
            user_id=user_id,
            plan_id=plan.id,
            start_date=start_date,
            end_date=end_date,
            is_active=True,
            payment_status='pending'
        )
        
        db.session.add(new_subscription)
        db.session.commit()
        
        return jsonify({
            'message': 'Subscription renewed successfully',
            'subscription': new_subscription.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500

@subscription_bp.route('/payments/process', methods=['POST'])
@jwt_required()
def process_payment():
    """Process payment for subscription"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        if not data.get('subscription_id') or not data.get('upi_address'):
            return jsonify({'message': 'Missing required fields'}), 400
        
        subscription = Subscription.query.get(data['subscription_id'])
        if not subscription or subscription.user_id != user_id:
            return jsonify({'message': 'Subscription not found'}), 404
        
        plan = subscription.plan
        
        # Simulate payment processing
        transaction_id = f"TXN-{uuid.uuid4().hex[:12].upper()}"
        
        # Create payment record
        payment = Payment(
            subscription_id=subscription.id,
            amount=plan.price,
            payment_method='upi',
            transaction_id=transaction_id,
            status='completed'
        )
        
        # Update subscription payment status
        subscription.payment_status = 'completed'
        
        db.session.add(payment)
        db.session.commit()
        
        return jsonify({
            'message': 'Payment processed successfully',
            'transaction_id': transaction_id,
            'subscription': subscription.to_dict()
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500
