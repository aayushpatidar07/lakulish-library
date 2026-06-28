# Lakulish Library - Smart AI Powered Library Experience

> A premium, modern, and fully interactive full-stack web application for a smart library system with AI-powered features, IoT device control, and membership management.

## 🌟 Features 

### Core Features
- ✨ **Modern UI** - Dark + Gold luxurious theme with glassmorphism
- 🔐 **User Authentication** - Secure registration, login, and JWT-based auth
- 💳 **Membership Plans** - Basic & Premium with automatic device features
- 🎛️ **Smart Control** - Control lights and fan (Premium users only)
- 🤖 **AI Chatbot** - Floating chatbot for instant support
- 🏢 **Facilities Overview** - Real-time facility availability
- 📱 **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- 🎨 **Smooth Animations** - Beautiful transitions and hover effects

### Advanced Features
- 💰 **Payment Integration** - UPI payment simulation
- 📅 **Subscription Tracking** - Automatic expiry notifications
- ⚡ **Smart Devices** - IoT simulation for fan and lights
- 📊 **Admin Panel** - User and subscription management
- 💬 **Chat History** - Store and retrieve chatbot conversations
- 🔄 **Renewal Management** - Easy subscription renewal process

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with animations
- **JavaScript ES6+** - Modern JavaScript

### Backend
- **Flask** - Python web framework
- **Flask-SQLAlchemy** - ORM
- **Flask-JWT-Extended** - JWT authentication
- **Flask-CORS** - Cross-origin support
- **SQLAlchemy** - Database toolkit

### Database
- **SQLite** - Development (built-in)
- **MySQL** - Production ready

### Tools & Utilities
- **npm** - Package management
- **pip** - Python package manager
- **Git** - Version control

## 📁 Project Structure


```
lakulish-library/
├── backend/              # Flask backend API
│   ├── app.py           # Main application
│   ├── config.py        # Configuration
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   └── requirements.txt  # Dependencies
│
├── frontend/            # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── styles/      # Global styles
│   │   ├── assets/      # API service & utilities
│   │   └── App.jsx      # Main app component
│   └── package.json
│
├── database/            # Database schema
│   └── schema.sql
│
└── docs/               # Documentation
    ├── SETUP.md        # Setup guide
    └── API_ROUTES.md   # API documentation
```

## 🚀 Quick Start

### Requirements
- Python 3.8+
- Node.js 14+
- npm or yarn

### Backend Setup (5 minutes)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
✅ Backend runs on `http://localhost:5000`

### Frontend Setup (5 minutes)
```bash
cd frontend
npm install
npm start
```
✅ Frontend runs on `http://localhost:3000`

## 🔐 Demo Credentials

**Admin Account:**
- Username: `admin`
- Password: `admin123`

**Demo UPI for Payments:**
- `test@okhdfcbank`
- `demo@ybl`
- `user@paytm`

## 📖 Documentation

- **Setup Guide**: See [SETUP.md](docs/SETUP.md)
- **API Documentation**: See [API_ROUTES.md](docs/API_ROUTES.md)
- **Database Schema**: See [schema.sql](database/schema.sql)

## 🎯 Key Pages

### User Pages
- **Home** (`/`) - Landing page with features overview
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - New user signup
- **Dashboard** (`/dashboard`) - User dashboard with subscription info
- **Plans** (`/plans`) - Membership plans and checkout
- **Smart Control** (`/smart-control`) - IoT device control (Premium)
- **Facilities** (`/facilities`) - Library facilities overview

### Admin Pages
- **Admin Panel** (`/admin`) - User & subscription management
- **Statistics** - System statistics and analytics

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password

### Subscriptions
- `GET /api/subscriptions/plans` - Get all plans
- `GET /api/subscriptions/current` - Get current subscription
- `POST /api/subscriptions/create` - Create subscription
- `POST /api/subscriptions/{id}/renew` - Renew subscription
- `POST /api/subscriptions/payments/process` - Process payment

### Facilities
- `GET /api/facilities` - Get all facilities
- `GET /api/facilities/{id}` - Get specific facility

### Devices (Premium)
- `GET /api/devices` - Get user devices
- `GET /api/devices/{id}` - Get device details
- `POST /api/devices/{id}/control` - Control device
- `POST /api/devices` - Add new device

### Chatbot
- `POST /api/chatbot/chat` - Send message
- `GET /api/chatbot/history` - Get chat history

### Admin
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/{id}` - Delete user
- `GET /api/admin/subscriptions` - Get all subscriptions
- `GET /api/admin/stats` - Get statistics

## 🎨 Design Highlights

### Color Scheme
- **Primary**: #1a1a2e (Dark Navy)
- **Secondary**: #16213e (Darker Navy)
- **Accent**: #ffd700 (Gold)
- **Text**: #e4e4e7 (Light Gray)

### Components
- Modern cards with hover effects
- Smooth fade-in animations
- Glassmorphic design elements
- Responsive grid layouts
- Interactive chatbot widget
- Real-time device controls

## 💡 Features Explained

### 1. Membership System
- **Basic Plan** (₹299/month): Business hours access
- **Premium Plan** (₹699/month): 24/7 access + smart device control

### 2. Smart Device Control
- **Lights**: On/Off with brightness control (0-100%)
- **Fan**: On/Off with 3 speed levels (Low/Medium/High)
- Real-time status updates

### 3. AI Chatbot
- Answers membership queries
- Provides facility information
- Assists with payments
- Logs conversation history

### 4. Admin Dashboard
- User management (view, deactivate, delete)
- Subscription management
- System statistics
- Activity monitoring

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with Werkzeug
- CORS protection
- Input validation & sanitization
- Secure cookie handling
- Admin-only endpoints
- Database relationships integrity

## 📱 Responsive Design

Fully responsive on all devices:
- ✅ Desktop (1920x1080+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 767px)

## 🚀 Deployment

### Backend (Heroku)
```bash
pip install gunicorn
gunicorn -w 4 app:app
```

### Frontend (Vercel/Netlify)
```bash
npm run build
```

## 📊 Database

### Tables
- Users
- Membership Plans
- Subscriptions
- User Devices
- Facilities
- Chat Messages
- Payments

### Auto-Generated Data
- Default membership plans
- Library facilities
- Admin user (username: admin)

## 🐛 Troubleshooting

### Backend Issues
- Port 5000 in use: Change port in app.py
- Module not found: Run `pip install -r requirements.txt`
- Database locked: Delete sqlite file and restart

### Frontend Issues
- Port 3000 in use: Run `PORT=3001 npm start`
- Dependencies error: Run `npm cache clean --force && npm install`
- API connection: Ensure backend is running on port 5000

## 📚 Learning Resources

The code is well-commented for learning:
- Each component has detailed comments
- API routes are documented
- Database models are explained
- CSS is organized and modular

## 🎓 Best Practices Implemented

- ✅ Component-based architecture
- ✅ Proper error handling
- ✅ Environment configuration
- ✅ RESTful API design
- ✅ Database relationships
- ✅ Authentication & authorization
- ✅ Responsive CSS Grid/Flexbox
- ✅ Smooth animations & transitions
- ✅ Clean & readable code
- ✅ Comments & documentation

## 🌟 What Makes This Special

1. **Complete Solution** - Everything from auth to IoT control
2. **Modern Design** - Luxurious dark + gold theme
3. **Premium UX** - Smooth animations and interactions
4. **Beginner-Friendly** - Well-commented and documented
5. **Production-Ready** - Error handling and security
6. **Feature-Rich** - AI chatbot, IoT control, payment simulation
7. **Responsive** - Mobile-first design
8. **Scalable** - Modular code structure

## 🎯 Next Steps

1. ✅ Follow [SETUP.md](docs/SETUP.md) to run the application
2. ✅ Login with demo account (admin/admin123)
3. ✅ Explore all features
4. ✅ Test API endpoints
5. ✅ Customize for your needs

## 📝 Notes

- This is a demo project for learning and development
- Payment integration is simulated (no real charges)
- IoT devices are simulated (no actual hardware)
- Database is automatically initialized on first run
- All data is local unless configured otherwise

## 🙌 Credits

Built with ❤️ for book lovers and tech enthusiasts.

---

**Ready to transform your library experience? Let's get started!** 🚀

For setup instructions, see [SETUP.md](docs/SETUP.md)
For API documentation, see [API_ROUTES.md](docs/API_ROUTES.md)
