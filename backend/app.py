"""
Main Flask Application for Lakulish Library System
"""
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from datetime import datetime

# Import configuration
from config import config

# Import models and database
from models import db, User, MembershipPlan, Facility

# Import blueprints (routes)
from routes import (
    auth_bp,
    subscription_bp,
    facilities_bp,
    devices_bp,
    chatbot_bp,
    admin_bp
)

def create_app(config_name='development'):
    """Application factory function"""
    
    # Create Flask app
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object(config[config_name])
    
    # Initialize extensions
    db.init_app(app)
    CORS(app)
    jwt = JWTManager(app)
    
    # Register blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(subscription_bp)
    app.register_blueprint(facilities_bp)
    app.register_blueprint(devices_bp)
    app.register_blueprint(chatbot_bp)
    app.register_blueprint(admin_bp)
    
    # Create tables
    with app.app_context():
        db.create_all()
        init_database()
    
    # Health check endpoint
    @app.route('/api/health', methods=['GET'])
    def health():
        """Health check endpoint"""
        return jsonify({
            'status': 'healthy',
            'timestamp': datetime.utcnow().isoformat()
        }), 200
    
    # Root endpoint
    @app.route('/api', methods=['GET'])
    def index():
        """API index"""
        return jsonify({
            'message': 'Lakulish Library API',
            'version': '1.0.0',
            'endpoints': {
                'auth': '/api/auth',
                'subscriptions': '/api/subscriptions',
                'facilities': '/api/facilities',
                'devices': '/api/devices',
                'chatbot': '/api/chatbot',
                'admin': '/api/admin'
            }
        }), 200
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({'message': 'Not found'}), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({'message': 'Internal server error'}), 500
    
    return app

def init_database():
    """Initialize database with default data"""
    
    # Check if data already exists
    if MembershipPlan.query.first():
        return
    
    # Create membership plans
    basic_plan = MembershipPlan(
        name='Basic',
        description='Essential library access with core facilities',
        price=299.0,
        duration_days=30,
        features=[
            'Access during business hours',
            'Quiet study zones',
            'Free WiFi',
            'Basic facilities'
        ]
    )
    
    premium_plan = MembershipPlan(
        name='Premium',
        description='Full access with smart device control and priority service',
        price=699.0,
        duration_days=30,
        features=[
            '24/7 library access',
            'Smart device control (lights, fan)',
            'Priority seating',
            'All facilities 24/7',
            'Advanced study zones',
            'Premium support'
        ]
    )
    
    db.session.add(basic_plan)
    db.session.add(premium_plan)
    
    # Create facilities
    facilities = [
        Facility(
            name='AC (Air Conditioning)',
            description='Full air conditioning throughout the library with comfortable temperature control',
            availability=100,
            icon='❄️'
        ),
        Facility(
            name='Lighting',
            description='Bright LED lighting in all study areas for optimal visibility',
            availability=100,
            icon='💡'
        ),
        Facility(
            name='Study Desks',
            description='50+ Individual study desks with ample workspace',
            availability=95,
            icon='🖥️'
        ),
        Facility(
            name='Comfortable Seating',
            description='Ergonomic chairs suitable for 6+ hours of study',
            availability=90,
            icon='🪑'
        ),
        Facility(
            name='Silent Zones',
            description='Dedicated quiet areas for focused study and deep work',
            availability=100,
            icon='🤫'
        ),
        Facility(
            name='High-Speed WiFi',
            description='Reliable internet connectivity throughout the library',
            availability=100,
            icon='📶'
        ),
    ]
    
    for facility in facilities:
        db.session.add(facility)
    
    # Create admin user
    admin_user = User(
        username='admin',
        email='admin@lakulish.com',
        full_name='Admin User',
        is_admin=True
    )
    admin_user.set_password('admin123')
    db.session.add(admin_user)
    
    # Commit all changes
    db.session.commit()

if __name__ == '__main__':
    app = create_app('development')
    app.run(debug=True, host='0.0.0.0', port=5000)
