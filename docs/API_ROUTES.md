# Lakulish Library - API Routes Documentation

## Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepass123",
  "full_name": "John Doe"
}
```

### Login User
**POST** `/auth/login`
```json
{
  "username": "john_doe",
  "password": "securepass123"
}
```

### Get Profile
**GET** `/auth/profile`
- Headers: `Authorization: Bearer {token}`

### Update Profile
**PUT** `/auth/profile`
- Headers: `Authorization: Bearer {token}`
```json
{
  "full_name": "John Updated",
  "email": "newemail@example.com",
  "phone": "+91-9876543210"
}
```

### Change Password
**POST** `/auth/change-password`
- Headers: `Authorization: Bearer {token}`
```json
{
  "old_password": "oldpass123",
  "new_password": "newpass123"
}
```

---

## Subscription Endpoints

### Get All Plans
**GET** `/subscriptions/plans`

### Get Current Subscription
**GET** `/subscriptions/current`
- Headers: `Authorization: Bearer {token}`

### Create Subscription
**POST** `/subscriptions/create`
- Headers: `Authorization: Bearer {token}`
```json
{
  "plan_id": 1
}
```

### Renew Subscription
**POST** `/subscriptions/{subscription_id}/renew`
- Headers: `Authorization: Bearer {token}`

### Process Payment
**POST** `/subscriptions/payments/process`
- Headers: `Authorization: Bearer {token}`
```json
{
  "subscription_id": 1,
  "upi_address": "user@upi"
}
```

---

## Facilities Endpoints

### Get All Facilities
**GET** `/facilities`

### Get Specific Facility
**GET** `/facilities/{facility_id}`

---

## Device Control Endpoints (Premium Users Only)

### Get All Devices
**GET** `/devices`
- Headers: `Authorization: Bearer {token}`

### Get Specific Device
**GET** `/devices/{device_id}`
- Headers: `Authorization: Bearer {token}`

### Control Device
**POST** `/devices/{device_id}/control`
- Headers: `Authorization: Bearer {token}`
```json
{
  "status": "on|off",
  "value": 0-100
}
```

### Add Device
**POST** `/devices`
- Headers: `Authorization: Bearer {token}`
```json
{
  "device_name": "Main Light",
  "device_type": "light"
}
```

---

## Chatbot Endpoints

### Send Message
**POST** `/chatbot/chat`
```json
{
  "message": "What are the membership plans?"
}
```

### Get Chat History
**GET** `/chatbot/history?limit=10`
- Headers: `Authorization: Bearer {token}`

---

## Admin Endpoints (Admin Only)

### Get All Users
**GET** `/admin/users`
- Headers: `Authorization: Bearer {token}`

### Delete User
**DELETE** `/admin/users/{user_id}`
- Headers: `Authorization: Bearer {token}`

### Deactivate User
**POST** `/admin/users/{user_id}/deactivate`
- Headers: `Authorization: Bearer {token}`

### Get All Subscriptions
**GET** `/admin/subscriptions`
- Headers: `Authorization: Bearer {token}`

### Cancel Subscription
**POST** `/admin/subscriptions/{subscription_id}/cancel`
- Headers: `Authorization: Bearer {token}`

### Get Statistics
**GET** `/admin/stats`
- Headers: `Authorization: Bearer {token}`

---

## Response Formats

### Success Response (200)
```json
{
  "message": "Success message",
  "data": {}
}
```

### Error Response (4xx/5xx)
```json
{
  "message": "Error message"
}
```

---

## Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer {token}
```

Token is returned after login/register and can be stored in cookies.

---

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `500` - Server Error
