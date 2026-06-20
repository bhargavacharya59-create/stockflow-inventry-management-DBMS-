# StockFlow - Entity Relationship (ER) Diagram Documentation

This document contains the official Entity-Relationship (ER) diagram for **StockFlow**, utilizing professional Database Management System (DBMS) notations suitable for academic project submission and technical evaluations.

---

## 1. Mermaid ER Diagram

The following Mermaid diagram outlines the entity relationships, fields, data types, primary keys (PK), and foreign keys (FK) mapped directly from the MongoDB/Mongoose schemas of StockFlow.

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        String name
        String email UK
        String password
        String role
        Date createdAt
        Date updatedAt
    }

    SUPPLIER {
        ObjectId _id PK
        String name
        String contactPerson
        String email
        String phone
        String address
        ObjectId createdBy FK
        Date createdAt
        Date updatedAt
    }

    PRODUCT {
        ObjectId _id PK
        String name
        String category
        Number price
        Number quantity
        ObjectId supplier FK
        String description
        ObjectId createdBy FK
        Date createdAt
        Date updatedAt
    }

    PURCHASE {
        ObjectId _id PK
        ObjectId product FK
        ObjectId supplier FK
        Number quantity
        Number price
        Number totalPrice
        Date purchaseDate
        ObjectId createdBy FK
        Date createdAt
        Date updatedAt
    }

    SALE {
        ObjectId _id PK
        ObjectId product FK
        Number quantity
        Number price
        Number totalPrice
        String customerName
        Date saleDate
        ObjectId createdBy FK
        Date createdAt
        Date updatedAt
    }

    ACTIVITY_LOG {
        ObjectId _id PK
        ObjectId user FK
        String action
        String entityType
        String entityName
        Date timestamp
        Date createdAt
        Date updatedAt
    }

    USER ||--o{ SUPPLIER : "registers"
    USER ||--o{ PRODUCT : "registers"
    USER ||--o{ PURCHASE : "records"
    USER ||--o{ SALE : "records"
    USER ||--o{ ACTIVITY_LOG : "generates"
    SUPPLIER ||--o{ PRODUCT : "supplies"
    SUPPLIER ||--o{ PURCHASE : "fulfills"
    PRODUCT ||--o{ PURCHASE : "contained_in"
    PRODUCT ||--o{ SALE : "sold_in"
```

---

## 2. Diagram Visual Rendering

Below is the high-quality, professional rendering of the Entity-Relationship diagram, showing tables, columns, and relationships in crow's foot notation.

![StockFlow ER Diagram](./stockflow-er-diagram.png)

---

## 3. Entity Details & Schema Constraints

### 3.1 USER Entity
* Mapped to collection: `users`
* Tracks administrators and staff members who access the system.
* **Constraints**: 
  - `email` is unique and validated against standard email regex format.
  - `password` is hashed using bcrypt prior to database storage.
  - `role` is restricted to `['admin', 'staff', 'user']`.

### 3.2 SUPPLIER Entity
* Mapped to collection: `suppliers`
* Tracks third-party vendors supplying inventory items.
* **Constraints**:
  - `email` is validated against standard email regex format.
  - `createdBy` must reference a valid `USER` object ID.

### 3.3 PRODUCT Entity
* Mapped to collection: `products`
* Represents active catalog items.
* **Constraints**:
  - `price` cannot be negative (min: 0).
  - `quantity` cannot be negative (min: 0).
  - `supplier` must reference a valid `SUPPLIER` object ID.
  - `createdBy` must reference a valid `USER` object ID.

### 3.4 PURCHASE Entity
* Mapped to collection: `purchases`
* Mappings of stock replenishment.
* **Constraints**:
  - `quantity` must be at least 1.
  - `price` cannot be negative.
  - `totalPrice` is auto-calculated as `quantity * price` via pre-save Mongoose hook.
  - `product` references `PRODUCT` ID.
  - `supplier` references `SUPPLIER` ID.

### 3.5 SALE Entity
* Mapped to collection: `sales`
* Mappings of product dispatches to customers.
* **Constraints**:
  - `quantity` must be at least 1.
  - `price` cannot be negative.
  - `totalPrice` is auto-calculated as `quantity * price` via pre-save Mongoose hook.
  - `product` references `PRODUCT` ID.
  - `createdBy` references `USER` ID.

### 3.6 ACTIVITY_LOG Entity
* Mapped to collection: `activitylogs`
* Tracks user-driven modifications to ensure full business auditability.
* **Constraints**:
  - `user` references `USER` ID.
  - `entityType` restricted to `['Product', 'Supplier', 'Purchase', 'Sale', 'Auth']`.
