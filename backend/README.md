# Lakulish Library Backend (Flask + SQLite)

This backend provides a simple, beginner-friendly API with SQLite.

## Features

- User registration
- User login
- Subscription system (Basic, Premium)
- Smart control settings (fan speed, light status)

## Tech Stack

- Python 3
- Flask
- SQLite

## Database

The database file is created automatically at:

- `backend/database.db`

Tables:

1. `users`
2. `subscriptions`
3. `controls`

## Run Step-by-Step (Windows PowerShell)

1. Open terminal and move to backend folder:

```powershell
Set-Location D:/library/lakulish-library/backend
```

2. Create virtual environment (recommended):

```powershell
python -m venv .venv
```

3. Activate virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

4. Install dependencies:

```powershell
pip install --upgrade pip
pip install -r requirements.txt
```

5. Run the backend:

```powershell
python app.py
```

6. Server URLs:

- `http://127.0.0.1:5000`
- `http://127.0.0.1:5000/api`

## API Routes

Both plain and `/api` prefixed routes are supported.

- `POST /register` or `POST /api/register`
- `POST /login` or `POST /api/login`
- `POST /subscribe` or `POST /api/subscribe`
- `GET /control` or `GET /api/control`
- `POST /control` or `POST /api/control`

## Postman Test Examples

### 1) Register

- Method: `POST`
- URL: `http://127.0.0.1:5000/register`
- JSON Body:

```json
{
  "name": "Aayush",
  "email": "aayush.test@example.com",
  "password": "test123"
}
```

### 2) Login

- Method: `POST`
- URL: `http://127.0.0.1:5000/login`
- JSON Body:

```json
{
  "email": "aayush.test@example.com",
  "password": "test123"
}
```

### 3) Subscribe

- Method: `POST`
- URL: `http://127.0.0.1:5000/subscribe`
- JSON Body:

```json
{
  "user_id": 1,
  "plan": "Premium"
}
```

### 4) Get Control Settings

- Method: `GET`
- URL:

```text
http://127.0.0.1:5000/control?user_id=1
```

### 5) Update Control Settings

- Method: `POST`
- URL: `http://127.0.0.1:5000/control`
- JSON Body:

```json
{
  "user_id": 1,
  "fan_speed": "high",
  "light_status": "on"
}
```

## Valid Values

- `plan`: `Basic` or `Premium`
- `fan_speed`: `low`, `medium`, `high`
- `light_status`: `on`, `off`

## Notes

- Passwords are stored using a secure hash (not plain text).
- If control settings do not exist for a user, default values are created on first `GET /control`:
  - `fan_speed = medium`
  - `light_status = off`
