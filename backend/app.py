"""
Simple Flask + SQLite backend for Lakulish Library.

This file includes:
1) Database creation logic
2) User registration and login
3) Subscription management
4) Smart control settings (fan + light)
"""

import os
import sqlite3
from datetime import datetime, timedelta, timezone

from flask import Flask, g, jsonify, request
from flask_cors import CORS
from werkzeug.security import check_password_hash, generate_password_hash


# -----------------------------------------------------------------------------
# App and database configuration
# -----------------------------------------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE_PATH = os.path.join(BASE_DIR, 'database.db')

VALID_PLANS = {'basic': 'Basic', 'premium': 'Premium'}
PLAN_DURATION_DAYS = {'Basic': 30, 'Premium': 30}
VALID_FAN_SPEEDS = {'low', 'medium', 'high'}
VALID_LIGHT_STATUS = {'on', 'off'}

app = Flask(__name__)
CORS(app)


def get_db():
    """Get a SQLite connection for the current request."""
    if 'db' not in g:
        g.db = sqlite3.connect(DATABASE_PATH)
        g.db.row_factory = sqlite3.Row
        g.db.execute('PRAGMA foreign_keys = ON;')
    return g.db


@app.teardown_appcontext
def close_db(error):
    """Close database connection after each request."""
    db = g.pop('db', None)
    if db is not None:
        db.close()


def init_db():
    """Create required tables if they do not already exist."""
    connection = sqlite3.connect(DATABASE_PATH)
    connection.execute('PRAGMA foreign_keys = ON;')
    cursor = connection.cursor()

    # Users table: stores basic account information.
    cursor.execute(
        '''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        );
        '''
    )

    # Subscriptions table: stores user plan and expiry date.
    cursor.execute(
        '''
        CREATE TABLE IF NOT EXISTS subscriptions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            plan TEXT NOT NULL,
            expiry_date TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );
        '''
    )

    # Controls table: keeps one smart-control row per user.
    cursor.execute(
        '''
        CREATE TABLE IF NOT EXISTS controls (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL UNIQUE,
            fan_speed TEXT NOT NULL,
            light_status TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );
        '''
    )

    connection.commit()
    connection.close()


# -----------------------------------------------------------------------------
# Helper functions
# -----------------------------------------------------------------------------
def get_json_body():
    """Safely read JSON body."""
    return request.get_json(silent=True) or {}


def normalize_plan(value):
    """Convert user input like 'basic' to 'Basic'."""
    if not isinstance(value, str):
        return None
    return VALID_PLANS.get(value.strip().lower())


def parse_user_id(value):
    """Convert user_id into a valid positive integer."""
    try:
        user_id = int(value)
        return user_id if user_id > 0 else None
    except (TypeError, ValueError):
        return None


def user_exists(db, user_id):
    """Check whether a user exists."""
    row = db.execute('SELECT id FROM users WHERE id = ?', (user_id,)).fetchone()
    return row is not None


# -----------------------------------------------------------------------------
# Routes
# -----------------------------------------------------------------------------
@app.get('/')
def home():
    """Simple status route."""
    return jsonify(
        {
            'message': 'Lakulish Library Flask API is running',
            'routes': ['/register', '/login', '/subscribe', '/control']
        }
    ), 200


@app.get('/api')
def api_home():
    """API base route for clients using /api prefix."""
    return jsonify(
        {
            'message': 'Lakulish Library Flask API is running',
            'routes': ['/api/register', '/api/login', '/api/subscribe', '/api/control']
        }
    ), 200


@app.post('/api/register')
@app.post('/register')
def register():
    """Register a new user with name, email, and password."""
    data = get_json_body()
    name = str(data.get('name', '')).strip()
    email = str(data.get('email', '')).strip().lower()
    password = str(data.get('password', '')).strip()

    if not name or not email or not password:
        return jsonify({'success': False, 'message': 'name, email, and password are required'}), 400

    db = get_db()
    try:
        password_hash = generate_password_hash(password)
        cursor = db.execute(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            (name, email, password_hash)
        )
        db.commit()

        return (
            jsonify(
                {
                    'success': True,
                    'message': 'User registered successfully',
                    'user': {'id': cursor.lastrowid, 'name': name, 'email': email}
                }
            ),
            201,
        )
    except sqlite3.IntegrityError:
        return jsonify({'success': False, 'message': 'Email already registered'}), 409


@app.post('/api/login')
@app.post('/login')
def login():
    """Validate user email and password."""
    data = get_json_body()
    email = str(data.get('email', '')).strip().lower()
    password = str(data.get('password', '')).strip()

    if not email or not password:
        return jsonify({'success': False, 'message': 'email and password are required'}), 400

    db = get_db()
    user = db.execute(
        'SELECT id, name, email, password FROM users WHERE email = ?',
        (email,)
    ).fetchone()

    if user is None or not check_password_hash(user['password'], password):
        return jsonify({'success': False, 'message': 'Invalid email or password'}), 401

    return (
        jsonify(
            {
                'success': True,
                'message': 'Login successful',
                'user': {'id': user['id'], 'name': user['name'], 'email': user['email']}
            }
        ),
        200,
    )


@app.post('/api/subscribe')
@app.post('/subscribe')
def subscribe():
    """Subscribe a user to Basic or Premium plan."""
    data = get_json_body()
    user_id = parse_user_id(data.get('user_id'))
    plan = normalize_plan(data.get('plan'))

    if user_id is None or plan is None:
        return jsonify({'success': False, 'message': 'Valid user_id and plan (Basic/Premium) are required'}), 400

    db = get_db()
    if not user_exists(db, user_id):
        return jsonify({'success': False, 'message': 'User not found'}), 404

    expiry_date = (datetime.now(timezone.utc) + timedelta(days=PLAN_DURATION_DAYS[plan])).date().isoformat()

    cursor = db.execute(
        'INSERT INTO subscriptions (user_id, plan, expiry_date) VALUES (?, ?, ?)',
        (user_id, plan, expiry_date)
    )
    db.commit()

    return (
        jsonify(
            {
                'success': True,
                'message': 'Subscription saved successfully',
                'subscription': {
                    'id': cursor.lastrowid,
                    'user_id': user_id,
                    'plan': plan,
                    'expiry_date': expiry_date,
                },
            }
        ),
        201,
    )


@app.get('/api/control')
@app.get('/control')
def get_control():
    """Get a user's fan and light settings using query param user_id."""
    user_id = parse_user_id(request.args.get('user_id'))
    if user_id is None:
        return jsonify({'success': False, 'message': 'Valid user_id query parameter is required'}), 400

    db = get_db()
    if not user_exists(db, user_id):
        return jsonify({'success': False, 'message': 'User not found'}), 404

    control = db.execute(
        'SELECT user_id, fan_speed, light_status FROM controls WHERE user_id = ?',
        (user_id,)
    ).fetchone()

    # If no settings exist yet, create default values.
    if control is None:
        db.execute(
            'INSERT INTO controls (user_id, fan_speed, light_status) VALUES (?, ?, ?)',
            (user_id, 'medium', 'off')
        )
        db.commit()
        control = db.execute(
            'SELECT user_id, fan_speed, light_status FROM controls WHERE user_id = ?',
            (user_id,)
        ).fetchone()

    return (
        jsonify(
            {
                'success': True,
                'control': {
                    'user_id': control['user_id'],
                    'fan_speed': control['fan_speed'],
                    'light_status': control['light_status'],
                },
            }
        ),
        200,
    )


@app.post('/api/control')
@app.post('/control')
def update_control():
    """Update fan_speed and light_status for a user."""
    data = get_json_body()
    user_id = parse_user_id(data.get('user_id'))
    fan_speed = str(data.get('fan_speed', '')).strip().lower()
    light_status = str(data.get('light_status', '')).strip().lower()

    if user_id is None:
        return jsonify({'success': False, 'message': 'Valid user_id is required'}), 400
    if fan_speed not in VALID_FAN_SPEEDS:
        return jsonify({'success': False, 'message': 'fan_speed must be low, medium, or high'}), 400
    if light_status not in VALID_LIGHT_STATUS:
        return jsonify({'success': False, 'message': 'light_status must be on or off'}), 400

    db = get_db()
    if not user_exists(db, user_id):
        return jsonify({'success': False, 'message': 'User not found'}), 404

    existing = db.execute('SELECT id FROM controls WHERE user_id = ?', (user_id,)).fetchone()
    if existing:
        db.execute(
            'UPDATE controls SET fan_speed = ?, light_status = ? WHERE user_id = ?',
            (fan_speed, light_status, user_id)
        )
    else:
        db.execute(
            'INSERT INTO controls (user_id, fan_speed, light_status) VALUES (?, ?, ?)',
            (user_id, fan_speed, light_status)
        )

    db.commit()

    return (
        jsonify(
            {
                'success': True,
                'message': 'Control settings updated successfully',
                'control': {
                    'user_id': user_id,
                    'fan_speed': fan_speed,
                    'light_status': light_status,
                },
            }
        ),
        200,
    )


# Initialize the database at startup.
init_db()


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
