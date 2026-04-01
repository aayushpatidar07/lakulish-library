"""
Smart device control routes for premium users
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, User, UserDevice, Subscription
from datetime import datetime

devices_bp = Blueprint('devices', __name__, url_prefix='/api/devices')

def is_premium_user(user_id):
    """Check if user has active premium subscription"""
    subscription = Subscription.query.filter_by(
        user_id=user_id,
        is_active=True
    ).first()
    
    if subscription and subscription.plan.name == 'Premium':
        if not subscription.is_expired():
            return True
    return False

@devices_bp.route('', methods=['GET'])
@jwt_required()
def get_devices():
    """Get all devices for user"""
    try:
        user_id = get_jwt_identity()
        
        # Check if premium user
        if not is_premium_user(user_id):
            return jsonify({'message': 'Premium subscription required'}), 403
        
        devices = UserDevice.query.filter_by(user_id=user_id).all()
        return jsonify({
            'devices': [device.to_dict() for device in devices]
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@devices_bp.route('/<int:device_id>', methods=['GET'])
@jwt_required()
def get_device(device_id):
    """Get specific device"""
    try:
        user_id = get_jwt_identity()
        
        # Check if premium user
        if not is_premium_user(user_id):
            return jsonify({'message': 'Premium subscription required'}), 403
        
        device = UserDevice.query.filter_by(id=device_id, user_id=user_id).first()
        
        if not device:
            return jsonify({'message': 'Device not found'}), 404
        
        return jsonify({
            'device': device.to_dict()
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@devices_bp.route('/<int:device_id>/control', methods=['POST'])
@jwt_required()
def control_device(device_id):
    """Control device (turn on/off, adjust speed)"""
    try:
        user_id = get_jwt_identity()
        
        # Check if premium user
        if not is_premium_user(user_id):
            return jsonify({'message': 'Premium subscription required'}), 403
        
        device = UserDevice.query.filter_by(id=device_id, user_id=user_id).first()
        
        if not device:
            return jsonify({'message': 'Device not found'}), 404
        
        data = request.get_json()
        
        # Update device status
        if 'status' in data:
            device.status = data['status']  # on/off
        
        if 'value' in data:
            device.value = data['value']  # 0-100 or 1-3 for fan
        
        device.last_updated = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'message': 'Device controlled successfully',
            'device': device.to_dict()
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500

@devices_bp.route('', methods=['POST'])
@jwt_required()
def add_device():
    """Add new device for user"""
    try:
        user_id = get_jwt_identity()
        
        # Check if premium user
        if not is_premium_user(user_id):
            return jsonify({'message': 'Premium subscription required'}), 403
        
        data = request.get_json()
        
        if not data.get('device_name') or not data.get('device_type'):
            return jsonify({'message': 'Missing required fields'}), 400
        
        # Create device
        device = UserDevice(
            user_id=user_id,
            device_name=data['device_name'],
            device_type=data['device_type'],
            status='off'
        )
        
        db.session.add(device)
        db.session.commit()
        
        return jsonify({
            'message': 'Device added successfully',
            'device': device.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500
