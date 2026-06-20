# StockFlow - REST API Documentation Overview

Welcome to the REST API documentation for the **StockFlow** Inventory Management System. This API provides resources for managing products, suppliers, purchase orders, client sales, dashboard analytics, and user authentication.

---

## 1. Global Configurations

### 1.1 Base URL
All API requests should be sent to the base URL:
* **Local Development**: `http://localhost:5000/api`
* **Production Deployed**: `https://stockflow-d2bb.onrender.com/api`

### 1.2 Content Type
All requests must send the content type header:
* `Content-Type: application/json`

### 1.3 Authentication
Most endpoints are protected and require a JSON Web Token (JWT) to authorize requests. To access protected routes:
1. Log in or register a profile via the public auth endpoints.
2. Extract the `token` from the response body.
3. Include the token in the `Authorization` header of all subsequent API requests as a Bearer token:
   ```http
   Authorization: Bearer <your_jwt_token_here>
   ```

---

## 2. API Endpoints Directory

| Resource / Module | Method | Endpoint | Description | Auth Required |
| :--- | :---: | :--- | :--- | :---: |
| **Authentication** | `POST` | `/api/auth/register` | Register a new administrator or staff account | No |
| | `POST` | `/api/auth/login` | Log in and receive a JWT authorization token | No |
| | `GET` | `/api/auth/profile` | Retrieve the authenticated user's profile info | Yes |
| **Dashboard** | `GET` | `/api/dashboard/stats` | Retrieve metrics, sales charts, and recent activity logs | Yes |
| **Products** | `GET` | `/api/products` | Retrieve all products (supports search/filter query) | Yes |
| | `POST` | `/api/products` | Create a new product catalog listing | Yes |
| | `GET` | `/api/products/:id` | Retrieve detailed information for a single product | Yes |
| | `PUT` | `/api/products/:id` | Update product details (category, price, qty, etc.) | Yes |
| | `DELETE`| `/api/products/:id` | Permanently delete a product from the database | Yes |
| **Suppliers** | `GET` | `/api/suppliers` | Retrieve all registered vendors | Yes |
| | `POST` | `/api/suppliers` | Register a new supplier partner | Yes |
| | `GET` | `/api/suppliers/:id`| Retrieve details of a specific supplier | Yes |
| | `PUT` | `/api/suppliers/:id`| Update supplier information (contact person, phone) | Yes |
| | `DELETE`| `/api/suppliers/:id`| Delete supplier (fails if active products reference it)| Yes |
| **Purchases** | `GET` | `/api/purchases` | Retrieve all incoming replenishment transactions | Yes |
| | `POST` | `/api/purchases` | Register purchase order (increments product stock) | Yes |
| | `GET` | `/api/purchases/:id`| Retrieve a specific purchase log | Yes |
| | `DELETE`| `/api/purchases/:id`| Cancel/delete purchase (decrements product stock) | Yes |
| **Sales** | `GET` | `/api/sales` | Retrieve all outbound sales transactions | Yes |
| | `POST` | `/api/sales` | Register sales dispatch (decrements product stock) | Yes |
| | `GET` | `/api/sales/:id` | Retrieve a specific sales log | Yes |
| | `DELETE`| `/api/sales/:id` | Cancel/delete sale (restores/increments product stock) | Yes |

---

## 3. Standard Response Format

All successful responses return a JSON object with a consistent structure:
```json
{
  "success": true,
  "count": 1, // Optional: returned when responding with lists
  "data": {
    // Response payload object or list
  }
}
```

## 4. Standard Error Format

In case of a bad request, invalid credentials, validation failures, or server crashes, the API returns a structured error response:
```json
{
  "success": false,
  "message": "Error details and description"
}
```
Standard status codes returned:
* `200 OK` - Request completed successfully.
* `201 Created` - Resource created successfully.
* `400 Bad Request` - Missing required parameters or validation check failures.
* `401 Unauthorized` - Missing token, expired session, or invalid credentials.
* `404 Not Found` - The requested entity does not exist.
* `500 Internal Server Error` - Database connection issues or unexpected runtime error.
