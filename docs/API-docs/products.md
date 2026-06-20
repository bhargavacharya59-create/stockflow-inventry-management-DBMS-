# Products REST API Endpoints

This module manages product items within the inventory catalog. All endpoints require authentication.

---

## 1. Get All Products

Retrieves a list of all products in the system. Supports optional search filter by product name or category.

* **Endpoint**: `/api/products`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Query Parameters
| Parameter | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `search` | String | No | Search string matching product `name` or `category` (case-insensitive regex) |

### Success Response (`200 OK`)
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "60d5ec8c1b8e8b2b9c7b902b",
      "name": "Wireless Mouse M10",
      "category": "Electronics",
      "price": 29.99,
      "quantity": 150,
      "supplier": {
        "_id": "60d5ec7a1b8e8b2b9c7b9020",
        "name": "Tech Supplies Inc."
      },
      "description": "Ergonomic wireless mouse with USB receiver",
      "createdBy": {
        "_id": "60d5ec4b1b8e8b2b9c7b901a",
        "name": "Jane Doe",
        "email": "jane@example.com"
      },
      "createdAt": "2026-05-29T03:10:00.000Z",
      "updatedAt": "2026-05-29T03:10:00.000Z"
    }
  ]
}
```

---

## 2. Create Product

Registers a new product catalog listing.

* **Endpoint**: `/api/products`
* **Method**: `POST`
* **Authentication Required**: Yes (`Bearer <token>`)

### Request Body (JSON)
| Field | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `name` | String | Yes | Name of the product (must be unique) |
| `category` | String | Yes | Category classification (e.g., Electronics, Stationery) |
| `price` | Number | Yes | Price per unit (must be $\ge$ 0) |
| `quantity` | Number | Yes | Initial inventory stock level (must be $\ge$ 0) |
| `supplier` | String | Yes | `_id` of the referencing Supplier |
| `description` | String | No | Detail description of the item |

```json
{
  "name": "Wireless Mouse M10",
  "category": "Electronics",
  "price": 29.99,
  "quantity": 150,
  "supplier": "60d5ec7a1b8e8b2b9c7b9020",
  "description": "Ergonomic wireless mouse with USB receiver"
}
```

### Success Response (`201 Created`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec8c1b8e8b2b9c7b902b",
    "name": "Wireless Mouse M10",
    "category": "Electronics",
    "price": 29.99,
    "quantity": 150,
    "supplier": "60d5ec7a1b8e8b2b9c7b9020",
    "description": "Ergonomic wireless mouse with USB receiver",
    "createdBy": "60d5ec4b1b8e8b2b9c7b901a",
    "createdAt": "2026-05-29T03:10:00.000Z",
    "updatedAt": "2026-05-29T03:10:00.000Z"
  }
}
```

### Error Response (`400 Bad Request`)
If required fields are missing:
```json
{
  "success": false,
  "message": "Please fill in all required fields (name, category, price, quantity, supplier)"
}
```

---

## 3. Get Product By ID

Retrieves detailed information for a single product listing.

* **Endpoint**: `/api/products/:id`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec8c1b8e8b2b9c7b902b",
    "name": "Wireless Mouse M10",
    "category": "Electronics",
    "price": 29.99,
    "quantity": 150,
    "supplier": {
      "_id": "60d5ec7a1b8e8b2b9c7b9020",
      "name": "Tech Supplies Inc."
    },
    "description": "Ergonomic wireless mouse with USB receiver",
    "createdBy": {
      "_id": "60d5ec4b1b8e8b2b9c7b901a",
      "name": "Jane Doe"
    },
    "createdAt": "2026-05-29T03:10:00.000Z",
    "updatedAt": "2026-05-29T03:10:00.000Z"
  }
}
```

### Error Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Product not found"
}
```

---

## 4. Update Product

Updates information of an existing product listing.

* **Endpoint**: `/api/products/:id`
* **Method**: `PUT`
* **Authentication Required**: Yes (`Bearer <token>`)

### Request Body (JSON)
All fields are optional; supply only the fields you wish to modify.
```json
{
  "price": 24.99,
  "quantity": 180
}
```

### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec8c1b8e8b2b9c7b902b",
    "name": "Wireless Mouse M10",
    "category": "Electronics",
    "price": 24.99,
    "quantity": 180,
    "supplier": "60d5ec7a1b8e8b2b9c7b9020",
    "description": "Ergonomic wireless mouse with USB receiver",
    "createdBy": "60d5ec4b1b8e8b2b9c7b901a",
    "createdAt": "2026-05-29T03:10:00.000Z",
    "updatedAt": "2026-05-29T03:15:00.000Z"
  }
}
```

---

## 5. Delete Product

Permanently deletes a product from the database catalog.

* **Endpoint**: `/api/products/:id`
* **Method**: `DELETE`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "message": "Product removed successfully"
}
```

### Error Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Product not found"
}
```
