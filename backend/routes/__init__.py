# Routes package
from .auth import auth_bp
from .subscription import subscription_bp
from .facilities import facilities_bp
from .devices import devices_bp
from .chatbot import chatbot_bp
from .admin import admin_bp

__all__ = [
    'auth_bp',
    'subscription_bp',
    'facilities_bp',
    'devices_bp',
    'chatbot_bp',
    'admin_bp'
]
