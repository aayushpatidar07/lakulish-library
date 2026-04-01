# Lakulish Library - Quick Reference Guide

## 🎯 Start Application (5 mins)

### Terminal 1 - Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
✅ http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm start
```
✅ http://localhost:3000

## 🔐 Demo Login
```
Username: admin
Password: admin123
```

## 📍 Main URLs

| Page | URL | Auth Required |
|------|-----|---------------|
| Home | / | No |
| Register | /register | No |
| Login | /login | No |
| Dashboard | /dashboard | Yes |
| Plans | /plans | No |
| Smart Control | /smart-control | Yes (Premium) |
| Admin | /admin | Yes (Admin) |

## 🔄 API Base URL
```
http://localhost:5000/api
```

## 📊 Database

### Auto-Initialized On Startup
- ✅ Tables created
- ✅ Sample plans added
- ✅ Facilities loaded
- ✅ Admin user created

### Access SQLite
```bash
cd backend
sqlite3 lakulish_library.db
.tables
SELECT * FROM users;
.exit
```

## 🛠️ Key Files to Edit

### Change Colors
📄 `frontend/src/styles/globals.css` (Lines 1-20)

### Add Plans
📄 `backend/app.py` (Function: `init_database()`)

### Add Facilities
📄 `backend/app.py` (Function: `init_database()`)

### API Endpoints
📁 `backend/routes/` (6 files)

### Pages
📁 `frontend/src/pages/` (6 components)

## 🧪 Test Endpoints

### Using Browser
```
GET http://localhost:5000/api/health
GET http://localhost:5000/api/subscriptions/plans
```

### Using cURL
```bash
# Test backend
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"t@t.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"pass123"}'
```

## 🎨 Customization

### Change Theme Color
Edit `frontend/src/styles/globals.css`:
```css
--accent: #ffd700;  /* Change to any color */
```

### Change App Name
Edit `frontend/public/index.html`:
```html
<title>Your App Name</title>
```

### Change Price
Edit `backend/app.py` → `init_database()`:
```python
price=299.0,  # Change this
```

## 📱 Responsive Breakpoints

| Device | Width |
|--------|-------|
| Mobile | < 768px |
| Tablet | 768px - 1024px |
| Desktop | > 1024px |

## ⚙️ Environment Variables

### Backend (.env)
```
FLASK_ENV=development
DATABASE_URL=sqlite:///lakulish_library.db
SECRET_KEY=your-secret
JWT_SECRET_KEY=your-jwt-secret
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🐛 Common Issues

### Port Already In Use
```bash
# Kill process
lsof -i :5000  # Find PID
kill -9 <PID>

# Or use different port
# Backend: change in app.py line: app.run(port=5001)
# Frontend: PORT=3001 npm start
```

### Dependencies Error
```bash
# Backend
pip install -r requirements.txt

# Frontend
npm cache clean --force
rm -rf node_modules
npm install
```

### Database Error
```bash
# Backend
rm lakulish_library.db
python app.py  # Recreates
```

### CORS Error
- Ensure backend running on :5000
- Frontend on :3000
- CORS already enabled in code

## 📚 Documentation Files

```
docs/
├── SETUP.md          # Detailed setup guide (300+ lines)
├── API_ROUTES.md     # All API endpoints
└── (In main folder)
    ├── README.md           # Project overview
    ├── PROJECT_SUMMARY.md  # What's included
    └── QUICK_GUIDE.md      # This file!
```

## 🚀 Development Tips

### Frontend Changes
```bash
# Auto-reloads on save
npm start
```

### Backend Changes
```bash
# Manual restart needed
ctrl+c
python app.py
```

### Clear Cache
```bash
# Browser DevTools → Application → Clear Storage
# Or: Ctrl+Shift+Delete
```

## 🗂️ Folder Structure Quick View

```
backend/
├── app.py                   # Main app
├── config.py               # Config
├── requirements.txt        # Dependencies
├── models/
│   └── database.py        # 7 models
└── routes/                # 6 route files
    ├── auth.py
    ├── subscription.py
    ├── devices.py
    ├── facilities.py
    ├── chatbot.py
    └── admin.py

frontend/
├── src/
│   ├── components/        # 4 components
│   ├── pages/            # 6 pages
│   ├── styles/           # Global CSS
│   ├── assets/           # API service
│   ├── App.jsx           # Main
│   └── index.js          # Entry
├── public/
│   └── index.html        # HTML
└── package.json          # Dependencies
```

## 💾 Save Progress

### Git Commands
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <url>
git push -u origin main
```

## 🎯 Next Steps After Setup

1. ✅ Run backend & frontend
2. ✅ Visit http://localhost:3000
3. ✅ Login (admin/admin123)
4. ✅ Explore dashboard
5. ✅ Test chatbot
6. ✅ Try device control
7. ✅ Check admin panel
8. ✅ Review code
9. ✅ Customize features
10. ✅ Deploy!

## 📞 Key Contacts

**Support Email:** support@lakulish.com
**Phone:** +91-9876-543-210

## 🔗 Useful Links

- [Python Docs](https://docs.python.org)
- [Flask Docs](https://flask.palletsprojects.com)
- [React Docs](https://react.dev)
- [SQLAlchemy Docs](https://docs.sqlalchemy.org)

## ⏰ Time Estimates

| Task | Time |
|------|------|
| Backend Setup | 5 min |
| Frontend Setup | 5 min |
| First Run | 2 min |
| Test Features | 10 min |
| Customization | 30 min |
| **Total** | **52 min** |

## 🎓 Learning Checklist

- [ ] Complete setup
- [ ] Understand folder structure
- [ ] Review API endpoints
- [ ] Test each feature
- [ ] Read code comments
- [ ] Customize colors/prices
- [ ] Add new feature
- [ ] Deploy project

---

**Need Help?** → Check [SETUP.md](docs/SETUP.md)

**Have Questions?** → Review [API_ROUTES.md](docs/API_ROUTES.md)

**Want Details?** → Read [README.md](README.md)

---

**Happy Coding! 🚀**
