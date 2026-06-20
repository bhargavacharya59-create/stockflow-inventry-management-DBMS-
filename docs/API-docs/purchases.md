# Purchases REST API Endpoints

This module manages incoming product stock replenishment transactions. All endpoints require authentication.

---

## 1. Get All Purchases

Retrieves a log of all product purchases.

* **Endpoint**: `/api/purchases`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "60d5ed121b8e8b2b9c7b903f",
      "product": {
        "_id": "60d5ec8c1b8e8b2b9c7b902b",
        "name": "Wireless Mouse M10",
        "category": "Electronics"
      },
      "supplier": {
        "_id": "60d5ec7a1b8e8b2b9c7b9020",
        "name": "Tech Supplies Inc."
      },
      "quantity": 50,
      "price": 18.5,
      "totalPrice": 925,
      "purchaseDate": "2026-05-29T03:20:00.000Z",
      "createdBy": {
        "_id": "60d5ec4b1b8e8b2b9c7b901a",
        "name": "Jane Doe",
        "email": "jane@example.com"
      },
      "createdAt": "2026-05-29T03:20:00.000Z",
      "updatedAt": "2026-05-29T03:20:00.000Z"
    }
  ]
}
```

---

## 2. Create Purchase (Replenish Stock)

Registers an incoming supplier replenishment transaction. The API will automatically increment the active quantity of the corresponding product in the inventory database.

* **Endpoint**: `/api/purchases`
* **Method**: `POST`
* **Authentication Required**: Yes (`Bearer <token>`)

### Request Body (JSON)
| Field | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `product` | String | Yes | `_id` of the Product to replenish |
| `supplier` | String | Yes | `_id` of the Supplier fulfilling the purchase |
| `quantity` | Number | Yes | Quantity purchased (must be $\ge$ 1) |
| `price` | Number | Yes | Unit price paid (must be $\ge$ 0) |

```json
{
  "product": "60d5ec8c1b8e8b2b9c7b902b",
  "supplier": "60d5ec7a1b8e8b2b9c7b9020",
  "quantity": 50,
  "price": 18.50
}
```

### Success Response (`201 Created`)
*Note: `totalPrice` is calculated dynamically on the server as `quantity * price` before database insertion.*
```json
{
  "success": true,
  "data": {
    "_id": "60d5ed121b8e8b2b9c7b903f",
    "product": "60d5ec8c1b8e8b2b9c7b902b",
    "supplier": "60d5ec7a1b8e8b2b9c7b9020",
    "quantity": 50,
    "price": 18.5,
    "totalPrice": 925,
    "createdBy": "60d5ec4b1b8e8b2b9c7b901a",
    "purchaseDate": "2026-05-29T03:20:00.000Z",
    "createdAt": "2026-05-29T03:20:00.000Z",
    "updatedAt": "2026-05-29T03:20:00.000Z"
  }
}
```

### Error Response (`400 Bad Request`)
If required fields are missing:
```json
{
  "success": false,
  "message": "Please fill in all required fields (product, supplier, quantity, price)"
}
```
If values are invalid:
```json
{
  "success": false,
  "message": "Quantity must be greater than 0, and price cannot be negative"
}
```

---

## 3. Get Purchase By ID

Retrieves details of a specific purchase transaction record.

* **Endpoint**: `/api/purchases/:id`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ed121b8e8b2b9c7b903f",
    "product": {
      "_id": "60d5ec8c1b8e8b2b9c7b902b",
      "name": "Wireless Mouse M10"
    },
    "supplier": {
      "_id": "60d5ec7a1b8e8b2b9c7b9020",
      "name": "Tech Supplies Inc."
    },
    "quantity": 50,
    "price": 18.5,
    "totalPrice": 925,
    "createdBy": {
      "_id": "60d5ec4b1b8e8b2b9c7b901a",
      "name": "Jane Doe"
    },
    "purchaseDate": "2026-05-29T03:20:00.000Z",
    "createdAt": "2026-05-29T03:20:00.000Z",
    "updatedAt": "2026-05-29T03:20:00.000Z"
  }
}
```

### Error Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Purchase record not found"
}
```

---

## 4. Delete/Cancel Purchase (Stock Rollback)

Deletes a purchase record and performs a database rollback operation. The system automatically decrements the purchase quantity from the product's active inventory (using `Math.max(0, current_stock - quantity)` to ensure stock levels never drop below zero).

* **Endpoint**: `/api/purchases/:id`
* **Method**: `DELETE`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "message": "Purchase removed and stock adjusted successfully"
}
```

### Error Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Purchase record not found"
}
```
