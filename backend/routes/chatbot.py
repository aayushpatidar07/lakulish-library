"""
AI Chatbot routes
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, ChatMessage
import re

chatbot_bp = Blueprint('chatbot', __name__, url_prefix='/api/chatbot')

# Knowledge base for FAQ responses
KNOWLEDGE_BASE = {
    'membership': {
        'keywords': ['membership', 'plan', 'subscribe', 'subscription', 'pricing'],
        'response': '''We offer two membership plans:
        
        1. **Basic Plan**: ₹299/month
           - Access to library during business hours
           - Quiet study zones
           - Free WiFi
           
        2. **Premium Plan**: ₹699/month
           - 24/7 library access
           - Smart device control (lights, fan)
           - Priority seating
           - Advanced facilities access
           - Renewal reminders
           
        Would you like to upgrade to premium? You can manage smart devices like fans and lights!'''
    },
    'facilities': {
        'keywords': ['facility', 'facilities', 'ac', 'lighting', 'desk', 'chair', 'seat', 'seating'],
        'response': '''Our library has excellent facilities:
        
        ✓ **Air Conditioning**: Full AC coverage with comfortable temperature
        ✓ **Lighting**: Bright LED lighting in all areas
        ✓ **Study Desks**: 50+ individual study desks
        ✓ **Comfortable Chairs**: Ergonomic seating for 6+ hours
        ✓ **Silent Zones**: Dedicated quiet areas for focused work
        ✓ **WiFi**: High-speed internet throughout
        ✓ **Power Outlets**: Available at all desks
        
        All facilities are available 24/7 for Premium members!'''
    },
    'payment': {
        'keywords': ['payment', 'upi', 'pay', 'cost', 'charge', 'price', 'fee'],
        'response': '''We accept secure UPI payments for memberships:
        
        • Choose your plan
        • Enter UPI ID
        • Complete payment
        • Instant activation
        
        Our UPI payment system is safe and encrypted. Your membership starts immediately after payment!
        
        Need help with payment? Contact support.'''
    },
    'devices': {
        'keywords': ['device', 'fan', 'light', 'control', 'smart', 'iot'],
        'response': '''Premium members can control smart devices:
        
        🌀 **Fan Control**: Low, Medium, High speeds
        💡 **Light Control**: Turn ON/OFF
        
        Access the Smart Control Panel in your dashboard to:
        • Monitor current settings
        • Adjust fan speed in real-time
        • Toggle lights on/off
        • View last update time
        
        This feature is only available for Premium members!'''
    },
    'renewal': {
        'keywords': ['renewal', 'renew', 'expire', 'expiry', 'extend'],
        'response': '''Your membership will expire soon! 

        Benefits of renewal:
        • Continuous access to library
        • Never miss premium features
        • Automatic smart device access
        • Seamless experience
        
        You'll get notifications 7 days before expiry. Renew anytime from your dashboard!
        
        Prompt renewal keeps you connected 🎯'''
    },
    'support': {
        'keywords': ['help', 'support', 'issue', 'problem', 'contact', 'question'],
        'response': '''I'm here to help! 

        I can assist with:
        ✓ Membership inquiries
        ✓ Facility information
        ✓ Device control guidance
        ✓ Payment & renewal help
        
        For technical issues, please contact:
        📧 Email: support@lakulish.com
        📞 Phone: +91-9876-543-210
        
        You can also use the Contact Form in your dashboard.'''
    }
}

def get_best_response(user_message):
    """Get best response from knowledge base"""
    user_message_lower = user_message.lower()
    
    # Check each category in knowledge base
    best_match = None
    max_keyword_matches = 0
    
    for category, data in KNOWLEDGE_BASE.items():
        keyword_matches = sum(
            1 for keyword in data['keywords']
            if keyword in user_message_lower
        )
        
        if keyword_matches > max_keyword_matches:
            max_keyword_matches = keyword_matches
            best_match = category
    
    # If match found, return response
    if best_match:
        return KNOWLEDGE_BASE[best_match]['response']
    
    # Default response
    return '''Hello! 👋 I'm the Lakulish Library Assistant. 

I can help you with:
• Membership & Plans
• Facility Information
• Smart Device Control
• Payment & Renewal
• General Support

Feel free to ask me anything about our services! What would you like to know?'''

@chatbot_bp.route('/chat', methods=['POST'])
def chat():
    """Send message to chatbot"""
    try:
        data = request.get_json()
        
        if not data.get('message'):
            return jsonify({'message': 'Empty message'}), 400
        
        user_message = data['message'].strip()
        
        # Get bot response
        bot_response = get_best_response(user_message)
        
        # Log message if user is authenticated
        user_id = None
        if 'Authorization' in request.headers:
            try:
                from flask_jwt_extended import decode_token
                from werkzeug.exceptions import Unauthorized
                jwt_token = request.headers.get('Authorization', '').replace('Bearer ', '')
                if jwt_token:
                    decoded = decode_token(jwt_token)
                    user_id = decoded['sub']
            except:
                pass
        
        # Save to database
        chat_message = ChatMessage(
            user_id=user_id,
            user_message=user_message,
            bot_response=bot_response
        )
        db.session.add(chat_message)
        db.session.commit()
        
        return jsonify({
            'user_message': user_message,
            'bot_response': bot_response,
            'message_id': chat_message.id
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500

@chatbot_bp.route('/history', methods=['GET'])
@jwt_required()
def get_chat_history():
    """Get chat history for user"""
    try:
        user_id = get_jwt_identity()
        limit = request.args.get('limit', 10, type=int)
        
        messages = ChatMessage.query.filter_by(user_id=user_id).order_by(
            ChatMessage.created_at.desc()
        ).limit(limit).all()
        
        return jsonify({
            'messages': [msg.to_dict() for msg in reversed(messages)]
        }), 200
    except Exception as e:
        return jsonify({'message': str(e)}), 500
