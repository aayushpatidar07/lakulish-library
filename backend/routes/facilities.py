"""
Facilities routes
"""
from flask import Blueprint, request, jsonify
from models import db, Facility

facilities_bp = Blueprint('facilities', __name__, url_prefix='/api/facilities')

@facilities_bp.route('', methods=['GET'])
def get_facilities():
    """Get all facilities"""
    try:
        facilities = Facility.query.filter_by(is_available=True).all()
        return jsonify({
            'facilities': [facility.to_dict() for facility in facilities]
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@facilities_bp.route('/<int:facility_id>', methods=['GET'])
def get_facility(facility_id):
    """Get specific facility"""
    try:
        facility = Facility.query.get(facility_id)
        
        if not facility:
            return jsonify({'message': 'Facility not found'}), 404
        
        return jsonify({
            'facility': facility.to_dict()
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500
