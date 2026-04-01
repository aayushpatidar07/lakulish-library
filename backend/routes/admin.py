"""
Admin routes for managing users and subscriptions
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, User, Subscription, MembershipPlan
from datetime import datetime

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')

def check_admin(user_id):
    """Check if user is admin"""
    user = User.query.get(user_id)
    return user and user.is_admin

@admin_bp.route('/users', methods=['GET'])
@jwt_required()
def get_users():
    """Get all users (admin only)"""
    try:
        user_id = get_jwt_identity()
        
        if not check_admin(user_id):
            return jsonify({'message': 'Admin access required'}), 403
        
        users = User.query.all()
        return jsonify({
            'users': [user.to_dict() for user in users]
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@admin_bp.route('/users/<int:user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    """Delete user (admin only)"""
    try:
        admin_id = get_jwt_identity()
        
        if not check_admin(admin_id):
            return jsonify({'message': 'Admin access required'}), 403
        
        # Prevent self-deletion
        if admin_id == user_id:
            return jsonify({'message': 'Cannot delete yourself'}), 400
        
        user = User.query.get(user_id)
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        db.session.delete(user)
        db.session.commit()
        
        return jsonify({'message': 'User deleted successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500

@admin_bp.route('/users/<int:user_id>/deactivate', methods=['POST'])
@jwt_required()
def deactivate_user(user_id):
    """Deactivate user account (admin only)"""
    try:
        admin_id = get_jwt_identity()
        
        if not check_admin(admin_id):
            return jsonify({'message': 'Admin access required'}), 403
        
        user = User.query.get(user_id)
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        user.is_active = False
        db.session.commit()
        
        return jsonify({'message': 'User deactivated successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500

@admin_bp.route('/subscriptions', methods=['GET'])
@jwt_required()
def get_subscriptions():
    """Get all subscriptions (admin only)"""
    try:
        user_id = get_jwt_identity()
        
        if not check_admin(user_id):
            return jsonify({'message': 'Admin access required'}), 403
        
        subscriptions = Subscription.query.all()
        return jsonify({
            'subscriptions': [sub.to_dict() for sub in subscriptions]
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@admin_bp.route('/subscriptions/<int:sub_id>/cancel', methods=['POST'])
@jwt_required()
def cancel_subscription(sub_id):
    """Cancel subscription (admin only)"""
    try:
        user_id = get_jwt_identity()
        
        if not check_admin(user_id):
            return jsonify({'message': 'Admin access required'}), 403
        
        subscription = Subscription.query.get(sub_id)
        if not subscription:
            return jsonify({'message': 'Subscription not found'}), 404
        
        subscription.is_active = False
        db.session.commit()
        
        return jsonify({'message': 'Subscription cancelled successfully'}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500

@admin_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_statistics():
    """Get system statistics (admin only)"""
    try:
        user_id = get_jwt_identity()
        
        if not check_admin(user_id):
            return jsonify({'message': 'Admin access required'}), 403
        
        total_users = User.query.count()
        active_users = User.query.filter_by(is_active=True).count()
        total_subscriptions = Subscription.query.count()
        active_subscriptions = Subscription.query.filter_by(is_active=True).count()
        premium_users = Subscription.query.join(MembershipPlan).filter(
            MembershipPlan.name == 'Premium',
            Subscription.is_active == True
        ).count()
        
        return jsonify({
            'total_users': total_users,
            'active_users': active_users,
            'total_subscriptions': total_subscriptions,
            'active_subscriptions': active_subscriptions,
            'premium_users': premium_users
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500
