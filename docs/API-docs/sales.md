# Sales REST API Endpoints

This module manages outbound product sales transactions. All endpoints require authentication.

---

## 1. Get All Sales

Retrieves a log of all sales dispatches.

* **Endpoint**: `/api/sales`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "60d5ed4c1b8e8b2b9c7b904c",
      "product": {
        "_id": "60d5ec8c1b8e8b2b9c7b902b",
        "name": "Wireless Mouse M10",
        "category": "Electronics"
      },
      "customerName": "John Smith",
      "quantity": 10,
      "price": 29.99,
      "totalPrice": 299.9,
      "saleDate": "2026-05-29T03:25:00.000Z",
      "createdBy": {
        "_id": "60d5ec4b1b8e8b2b9c7b901a",
        "name": "Jane Doe",
        "email": "jane@example.com"
      },
      "createdAt": "2026-05-29T03:25:00.000Z",
      "updatedAt": "2026-05-29T03:25:00.000Z"
    }
  ]
}
```

---

## 2. Create Sale (Dispatch Product)

Registers an outbound sales transaction. The API verifies that the requested quantity does not exceed the current available quantity in stock, then automatically decrements the stock counts.

* **Endpoint**: `/api/sales`
* **Method**: `POST`
* **Authentication Required**: Yes (`Bearer <token>`)

### Request Body (JSON)
| Field | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `product` | String | Yes | `_id` of the Product to sell |
| `customerName` | String | Yes | Name of the customer receiving the order |
| `quantity` | Number | Yes | Quantity sold (must be $\ge$ 1) |
| `price` | Number | Yes | Unit price charged (must be $\ge$ 0) |

```json
{
  "product": "60d5ec8c1b8e8b2b9c7b902b",
  "customerName": "John Smith",
  "quantity": 10,
  "price": 29.99
}
```

### Success Response (`201 Created`)
*Note: `totalPrice` is calculated dynamically on the server as `quantity * price` before database insertion.*
```json
{
  "success": true,
  "data": {
    "_id": "60d5ed4c1b8e8b2b9c7b904c",
    "product": "60d5ec8c1b8e8b2b9c7b902b",
    "customerName": "John Smith",
    "quantity": 10,
    "price": 29.99,
    "totalPrice": 299.9,
    "createdBy": "60d5ec4b1b8e8b2b9c7b901a",
    "saleDate": "2026-05-29T03:25:00.000Z",
    "createdAt": "2026-05-29T03:25:00.000Z",
    "updatedAt": "2026-05-29T03:25:00.000Z"
  }
}
```

### Error Response (`400 Bad Request - Stock Validation Fail`)
If the quantity in stock is less than the requested amount:
```json
{
  "success": false,
  "message": "Insufficient stock. Only 8 units available."
}
```
If required fields are missing:
```json
{
  "success": false,
  "message": "Please fill in all required fields (product, quantity, price, customerName)"
}
```

---

## 3. Get Sale By ID

Retrieves details of a specific sale dispatch transaction record.

* **Endpoint**: `/api/sales/:id`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ed4c1b8e8b2b9c7b904c",
    "product": {
      "_id": "60d5ec8c1b8e8b2b9c7b902b",
      "name": "Wireless Mouse M10"
    },
    "customerName": "John Smith",
    "quantity": 10,
    "price": 29.99,
    "totalPrice": 299.9,
    "createdBy": {
      "_id": "60d5ec4b1b8e8b2b9c7b901a",
      "name": "Jane Doe"
    },
    "saleDate": "2026-05-29T03:25:00.000Z",
    "createdAt": "2026-05-29T03:25:00.000Z",
    "updatedAt": "2026-05-29T03:25:00.000Z"
  }
}
```

### Error Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Sale record not found"
}
```

---

## 4. Delete/Cancel Sale (Stock Rollback)

Deletes a sale record and performs a database rollback operation. The system automatically adds the sold quantity back into the product's active inventory.

* **Endpoint**: `/api/sales/:id`
* **Method**: `DELETE`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "message": "Sale removed and stock adjusted successfully"
}
```

### Error Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Sale record not found"
}
```
