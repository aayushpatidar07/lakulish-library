# Lakulish Library - Complete Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Project Structure](#project-structure)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Running the Application](#running-the-application)
6. [Demo Credentials](#demo-credentials)
7. [Features Overview](#features-overview)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required
- **Python 3.8+** - For backend
- **Node.js 14+** - For frontend
- **npm or yarn** - Package manager
- **SQLite** (built-in) or **MySQL 5.7+**
- **Git** (optional)

### Optional
- **Postman** - For API testing
- **MySQL Workbench** - For database visualization

---

## Project Structure

```
lakulish-library/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── config.py              # Configuration settings
│   ├── requirements.txt        # Python dependencies
│   ├── models/
│   │   ├── database.py       # Database models
│   │   └── __init__.py
│   └── routes/
│       ├── auth.py           # Authentication routes
│       ├── subscription.py    # Subscription routes
│       ├── facilities.py      # Facilities routes
│       ├── devices.py         # Device control routes
│       ├── chatbot.py         # Chatbot routes
│       ├── admin.py           # Admin routes
│       └── __init__.py
│
├── frontend/
│   ├── public/
│   │   └── index.html        # HTML entry point
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Chatbot.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── ...css files
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Plans.jsx
│   │   │   ├── SmartControl.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ...css files
│   │   ├── styles/           # Global styles
│   │   │   └── globals.css
│   │   ├── assets/           # Utilities and services
│   │   │   └── apiService.js
│   │   ├── App.jsx           # Main component
│   │   ├── index.js          # Entry point
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── database/
│   └── schema.sql            # Database schema
│
├── docs/
│   ├── API_ROUTES.md         # API documentation
│   └── SETUP.md              # This file
│
└── README.md                 # Project overview
```

---

## Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Create Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Set Environment Variables (Optional)
Create a `.env` file in backend directory:
```
FLASK_ENV=development
DATABASE_URL=sqlite:///lakulish_library.db
SECRET_KEY=your-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-key
```

### Step 5: Initialize Database
The database is automatically initialized when you run the app for the first time. Tables, sample data, and admin user are created automatically.

### Step 6: Run Backend Server
```bash
python app.py
```

**Expected Output:**
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://0.0.0.0:5000
```

✅ Backend is running at `http://localhost:5000`

---

## Frontend Setup

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Create .env File (if needed)
Create a `.env` file in frontend directory:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 4: Start Development Server
```bash
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view lakulish-library-frontend in the browser.

  Local:            http://localhost:3000
```

✅ Frontend is running at `http://localhost:3000`

---

## Running the Application

### Option 1: Run Both Simultaneously (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Option 2: Using Docker (Optional)

```bash
# Build backend image
docker build -t lakulish-backend ./backend

# Build frontend image
docker build -t lakulish-frontend ./frontend

# Run both with docker-compose
docker-compose up
```

---

## Demo Credentials

### Admin Account
```
Username: admin
Password: admin123
Email: admin@lakulish.com
```

### Demo UPI Addresses (for payments)
```
test@okhdfcbank
demo@ybl
user@paytm
```

### Test User Creation
1. Go to **Register** page
2. Create any account with email like `test@example.com`
3. Use the account to explore features

---

## Features Overview

### 1. **User Authentication**
- Register new account
- Login with credentials
- Password change
- Profile update
- JWT token-based auth

### 2. **Membership Plans**
- View all plans (Basic & Premium)
- Subscribe to plans
- Simulate UPI payment
- Renew subscription
- Track expiry dates

### 3. **Facilities**
- View all library facilities
- Check availability status
- Real-time updates

### 4. **Smart Device Control** (Premium Only)
- Control lights (ON/OFF, brightness)
- Control fan (speeds: Low/Medium/High)
- IoT simulation
- Device status tracking

### 5. **AI Chatbot**
- Floating chatbot widget
- Answer membership queries
- Facility information
- Payment help
- Chat history logging

### 6. **Admin Panel**
- View all users
- Manage subscriptions
- System statistics
- Deactivate users
- Cancel subscriptions

### 7. **Responsive Design**
- Mobile-friendly interface
- Dark + Gold theme
- Smooth animations
- Glassmorphism effects
- Cross-browser compatible

---

## Usage Guide

### For Regular Users

1. **Register Account**
   - Go to home page
   - Click "Sign Up"
   - Fill registration form
   - Create account

2. **Choose Plan**
   - Go to "Plans" page
   - Select any plan
   - Review features
   - Complete payment

3. **Access Dashboard**
   - Login with credentials
   - View subscription status
   - Check remaining days
   - Access quick actions

4. **Control Smart Devices** (Premium)
   - Go to "Smart Control"
   - Adjust lights and fan
   - Monitor device status

5. **Chat with Bot**
   - Click chatbot button (bottom-right)
   - Ask questions about membership/facilities/payment
   - Get instant answers

### For Admin

1. **Login as Admin**
   - Username: `admin`
   - Password: `admin123`

2. **Access Admin Panel**
   - Click "Admin" in navigation
   - View statistics
   - Manage users
   - View subscriptions

---

## API Testing

### Using Postman

1. **Import API Collection**
   - Use endpoints from `docs/API_ROUTES.md`

2. **Test Authentication**
```bash
POST http://localhost:5000/api/auth/login
{
  "username": "admin",
  "password": "admin123"
}
```

3. **Use Token**
   - Copy access_token from response
   - Add to Authorization header: `Bearer {token}`

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"pass123"}'

# Get Profile
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer {token}"
```

---

## Database Management

### Access SQLite Database

```bash
# Navigate to backend directory
cd backend

# Open database
sqlite3 lakulish_library.db

# View tables
.tables

# Query users
SELECT * FROM users;

# Exit
.exit
```

### Reset Database

```bash
# Delete existing database
rm lakulish_library.db  # Linux/Mac
del lakulish_library.db  # Windows

# Run app again to recreate
python app.py
```

---

## Customization

### Change Theme Colors

Edit `frontend/src/styles/globals.css`:
```css
:root {
  --primary: #1a1a2e;      /* Change this */
  --secondary: #16213e;    /* Change this */
  --accent: #ffd700;       /* Change this */
  /* ... other colors */
}
```

### Change Membership Plans

Edit `backend/app.py` → `init_database()` function

### Add More Facilities

Edit `backend/app.py` → `init_database()` function

### Modify Device Types

Edit `backend/routes/devices.py`

---

## Troubleshooting

### Backend Issues

**Problem: Port 5000 already in use**
```bash
# Find process using port 5000
lsof -i :5000  # Linux/Mac
netstat -ano | findstr :5000  # Windows

# Kill process (Linux/Mac)
kill -9 <PID>

# Or change port in app.py:
# app.run(port=5001)
```

**Problem: Module not found**
```bash
# Reinstall dependencies
pip install -r requirements.txt

# Verify installation
pip list
```

**Problem: Database locked**
```bash
# Delete database and recreate
rm lakulish_library.db
python app.py
```

### Frontend Issues

**Problem: Port 3000 already in use**
```bash
# Run on different port
PORT=3001 npm start
```

**Problem: Dependencies not installed**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

**Problem: API connection error**
- Check backend is running on port 5000
- Verify `REACT_APP_API_URL` in `.env`
- Check CORS is enabled in backend (it should be)

### Common Errors

**CORS Error**
- Backend is running on different port
- Add backend URL to CORS whitelist in `config.py`

**401 Unauthorized**
- Token expired - login again
- Token not sent in headers
- Using wrong token

**404 Not Found**
- Check endpoint path in `API_ROUTES.md`
- Verify backend is running
- Check request method (GET/POST/PUT/DELETE)

---

## Performance Optimization

### Backend
```bash
# Use production WSGI server
pip install gunicorn
gunicorn -w 4 app:app
```

### Frontend
```bash
# Build optimized production bundle
npm run build
```

### Database
- Enable query caching
- Create indexes for frequent queries
- Use pagination for large datasets

---

## Security Best Practices

1. **Change default admin password**
   - Update password after first login
   - Use strong passwords

2. **Environment Variables**
   - Never commit `.env` file
   - Use secure secret keys
   - Rotate JWT secrets regularly

3. **HTTPS**
   - Enable SSL/TLS in production
   - Use secure cookies

4. **Input Validation**
   - Backend validates all inputs
   - Sanitize user data
   - Use prepared statements

5. **Authentication**
   - JWT tokens expire after 7 days
   - Implement refresh tokens
   - Use password hashing (Werkzeug)

---

## Building for Production

### Backend
```bash
# Set production environment
export FLASK_ENV=production

# Use production database (MySQL)
export DATABASE_URL=mysql://user:password@host/db

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend
```bash
# Build optimized bundle
npm run build

# Deploy build folder to webserver
# Use nginx or apache
```

---

## Support & Documentation

- **API Documentation**: See `docs/API_ROUTES.md`
- **Database Schema**: See `database/schema.sql`
- **Code Comments**: Well-documented throughout
- **Issues**: Check terminal output for errors

---

## Next Steps

After running successfully:

1. ✅ Create test accounts
2. ✅ Test all features
3. ✅ Subscribe to premium
4. ✅ Control smart devices
5. ✅ Chat with bot
6. ✅ Check admin panel
7. ✅ Explore API endpoints

---

## License

Lakulish Library - Built for Learning & Development

---

**Happy Learning! 📚✨**
