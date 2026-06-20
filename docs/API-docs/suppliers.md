# Suppliers REST API Endpoints

This module manages partner vendors who supply goods. All endpoints require authentication.

---

## 1. Get All Suppliers

Retrieves a list of all suppliers. Supports search filter by name or contact person.

* **Endpoint**: `/api/suppliers`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Query Parameters
| Parameter | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `search` | String | No | Search string matching supplier `name` or `contactPerson` (case-insensitive regex) |

### Success Response (`200 OK`)
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "60d5ec7a1b8e8b2b9c7b9020",
      "name": "Tech Supplies Inc.",
      "contactPerson": "Alice Smith",
      "email": "alice@techsupplies.com",
      "phone": "+1-555-0199",
      "address": "123 Silicon Blvd, Tech City",
      "createdBy": {
        "_id": "60d5ec4b1b8e8b2b9c7b901a",
        "name": "Jane Doe",
        "email": "jane@example.com"
      },
      "createdAt": "2026-05-29T03:05:00.000Z",
      "updatedAt": "2026-05-29T03:05:00.000Z"
    }
  ]
}
```

---

## 2. Create Supplier

Registers a new supplier vendor profile.

* **Endpoint**: `/api/suppliers`
* **Method**: `POST`
* **Authentication Required**: Yes (`Bearer <token>`)

### Request Body (JSON)
| Field | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `name` | String | Yes | Unique name of the vendor supplier |
| `contactPerson` | String | No | Name of the primary account representative |
| `email` | String | Yes | Contact email address |
| `phone` | String | Yes | Telephone number |
| `address` | String | No | Warehouse or corporate physical address |

```json
{
  "name": "Tech Supplies Inc.",
  "contactPerson": "Alice Smith",
  "email": "alice@techsupplies.com",
  "phone": "+1-555-0199",
  "address": "123 Silicon Blvd, Tech City"
}
```

### Success Response (`201 Created`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec7a1b8e8b2b9c7b9020",
    "name": "Tech Supplies Inc.",
    "contactPerson": "Alice Smith",
    "email": "alice@techsupplies.com",
    "phone": "+1-555-0199",
    "address": "123 Silicon Blvd, Tech City",
    "createdBy": "60d5ec4b1b8e8b2b9c7b901a",
    "createdAt": "2026-05-29T03:05:00.000Z",
    "updatedAt": "2026-05-29T03:05:00.000Z"
  }
}
```

### Error Response (`400 Bad Request`)
If required fields are missing:
```json
{
  "success": false,
  "message": "Please fill in all required fields (name, email, phone)"
}
```

---

## 3. Get Supplier By ID

Retrieves details of a specific supplier.

* **Endpoint**: `/api/suppliers/:id`
* **Method**: `GET`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec7a1b8e8b2b9c7b9020",
    "name": "Tech Supplies Inc.",
    "contactPerson": "Alice Smith",
    "email": "alice@techsupplies.com",
    "phone": "+1-555-0199",
    "address": "123 Silicon Blvd, Tech City",
    "createdBy": {
      "_id": "60d5ec4b1b8e8b2b9c7b901a",
      "name": "Jane Doe"
    },
    "createdAt": "2026-05-29T03:05:00.000Z",
    "updatedAt": "2026-05-29T03:05:00.000Z"
  }
}
```

### Error Response (`404 Not Found`)
```json
{
  "success": false,
  "message": "Supplier not found"
}
```

---

## 4. Update Supplier

Updates the profile details of an existing supplier.

* **Endpoint**: `/api/suppliers/:id`
* **Method**: `PUT`
* **Authentication Required**: Yes (`Bearer <token>`)

### Request Body (JSON)
All fields are optional; supply only the fields you wish to modify.
```json
{
  "contactPerson": "Alice Johnson",
  "phone": "+1-555-0200"
}
```

### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec7a1b8e8b2b9c7b9020",
    "name": "Tech Supplies Inc.",
    "contactPerson": "Alice Johnson",
    "email": "alice@techsupplies.com",
    "phone": "+1-555-0200",
    "address": "123 Silicon Blvd, Tech City",
    "createdBy": "60d5ec4b1b8e8b2b9c7b901a",
    "createdAt": "2026-05-29T03:05:00.000Z",
    "updatedAt": "2026-05-29T03:12:00.000Z"
  }
}
```

---

## 5. Delete Supplier

Deletes a supplier. The API enforces relational referential integrity: it blocks deletion if any active products are associated with the supplier.

* **Endpoint**: `/api/suppliers/:id`
* **Method**: `DELETE`
* **Authentication Required**: Yes (`Bearer <token>`)

### Success Response (`200 OK`)
```json
{
  "success": true,
  "message": "Supplier removed successfully"
}
```

### Error Response (`400 Bad Request - Referential Integrity Check`)
If the supplier has active catalog products referencing their ID:
```json
{
  "success": false,
  "message": "Cannot delete supplier associated with active products. Please reassign or delete the products first."
}
```
If the supplier does not exist:
```json
{
  "success": false,
  "message": "Supplier not found"
}
```
