# Authentication REST API Endpoints

This module handles registration, login, and retrieving authenticated user profile information.

---

## 1. Register User

Creates a new user profile with either an administrative or staff role.

* **Endpoint**: `/api/auth/register`
* **Method**: `POST`
* **Authentication Required**: No

### Request Body (JSON)
| Field | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `name` | String | Yes | Full name of the user |
| `email` | String | Yes | Email address (must be unique and match email format) |
| `password` | String | Yes | Plain text password (minimum 6 characters) |
| `role` | String | No | Role designation: `admin`, `staff`, or `user` (default: `user`) |

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securepassword123",
  "role": "staff"
}
```

### Success Response (`201 Created`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec4b1b8e8b2b9c7b901a",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "staff",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Error Response (`400 Bad Request`)
If required fields are missing:
```json
{
  "success": false,
  "message": "Please fill in all required fields (name, email, password)"
}
```
If email is already registered:
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

---

## 2. Login User

Verifies login credentials and issues a JSON Web Token (JWT) for authentication.

* **Endpoint**: `/api/auth/login`
* **Method**: `POST`
* **Authentication Required**: No

### Request Body (JSON)
| Field | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `email` | String | Yes | User email address |
| `password` | String | Yes | User password |

```json
{
  "email": "jane@example.com",
  "password": "securepassword123"
}
```

### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec4b1b8e8b2b9c7b901a",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "staff",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Error Response (`401 Unauthorized`)
If email or password does not match:
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

## 3. Get User Profile

Retrieves profile data of the currently logged-in user using the JWT token.

* **Endpoint**: `/api/auth/profile`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Request Headers
```http
Authorization: Bearer <your_jwt_token_here>
```

### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec4b1b8e8b2b9c7b901a",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "staff",
    "createdAt": "2026-05-29T03:00:00.000Z",
    "updatedAt": "2026-05-29T03:00:00.000Z"
  }
}
```

### Error Response (`401 Unauthorized`)
If token is invalid or missing:
```json
{
  "success": false,
  "message": "Not authorized, token failed"
}
```
