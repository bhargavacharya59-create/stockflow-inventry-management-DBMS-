# StockFlow - System Architecture Documentation

This document describes the high-level system architecture and detailed operational data flows for **StockFlow**, a modern MERN-stack Inventory Management System.

---

## 1. High-Level Component Architecture

StockFlow follows a classic three-tier architecture model consisting of the Presentation Tier (React Frontend), Application Tier (Express/Node.js Backend), and Data Tier (MongoDB Atlas Cloud Database).

```mermaid
graph TD
    %% Define styles
    classDef client fill:#eef2f7,stroke:#3b82f6,stroke-width:2px,font-weight:bold,color:#1e3a8a;
    classDef server fill:#f0fdf4,stroke:#22c55e,stroke-width:2px,font-weight:bold,color:#14532d;
    classDef database fill:#fff7ed,stroke:#f97316,stroke-width:2px,font-weight:bold,color:#7c2d12;
    classDef actor fill:#faf5ff,stroke:#a855f7,stroke-width:2px,font-weight:bold,color:#581c87;

    %% Components
    User([👤 Operator Browser]) :::actor
    FE[💻 Presentation Tier: React.js & Bootstrap] :::client
    BE[⚙️ Application Tier: Node.js & Express API] :::server
    DB[(🗄️ Data Tier: MongoDB Atlas Cloud Database)] :::database

    %% Connections
    User <--> |HTTPS / UI Interaction| FE
    FE <--> |Axios REST Client + JWT Bearer Auth| BE
    BE <--> |Mongoose ODM / MongoDB Native Driver| DB
```

---

## 2. Operational Flows

The sub-sections below detail how data moves through the architecture during specific business transactions.

### 2.1 Authentication Flow
Secures the application via JSON Web Tokens (JWT). All subsequent modules require a valid token to authorize requests.

```mermaid
sequenceDiagram
    autonumber
    actor User as 👤 Operator Browser
    participant FE as 💻 React Frontend
    participant BE as ⚙️ Express Backend
    participant DB as 🗄️ MongoDB Atlas

    User->>FE: Enter login credentials (email & password)
    FE->>BE: POST /api/auth/login {email, password}
    BE->>DB: Query User schema by email
    DB-->>BE: Return hashed password & role
    BE->>BE: Verify password match (bcrypt.compare)
    Note over BE: If valid, generate JWT signed with JWT_SECRET
    BE-->>FE: Return JSON Response with user data & JWT token
    FE->>FE: Store JWT in localStorage & set AuthState Context
    FE-->>User: Redirect to dashboard view
```

### 2.2 Product Management Flow
Provides catalog management for items, associating each listing with a registered supplier and user creator.

```mermaid
sequenceDiagram
    autonumber
    actor User as 👤 Operator Browser
    participant FE as 💻 React Frontend
    participant BE as ⚙️ Express Backend
    participant DB as 🗄️ MongoDB Atlas

    User->>FE: Create/Update Product Form input
    FE->>BE: POST/PUT /api/products {name, category, price, quantity, supplier} (includes JWT Header)
    Note over BE: Verify JWT in authMiddleware
    BE->>DB: Validate constraints & Save Product
    DB-->>BE: Confirm save
    BE->>DB: Create ActivityLog {action: "created/updated", entity: "Product"}
    DB-->>BE: Confirm log
    BE-->>FE: Return saved product details
    FE-->>User: Display Toast success message
```

### 2.3 Purchase Flow (Stock Inflow)
Increments product inventory counts. If a transaction is cancelled, it rolls back by decrementing the stock level.

```mermaid
sequenceDiagram
    autonumber
    actor User as 👤 Operator Browser
    participant FE as 💻 React Frontend
    participant BE as ⚙️ Express Backend
    participant DB as 🗄️ MongoDB Atlas

    User->>FE: Fill Purchase transaction form
    FE->>BE: POST /api/purchases {product, supplier, quantity, price}
    Note over BE: Validate JWT auth
    BE->>DB: Find target Product
    DB-->>BE: Return Product doc
    BE->>BE: Calculate totalPrice = quantity * price
    BE->>DB: Save Purchase record
    DB-->>BE: Confirm Purchase doc
    BE->>DB: Increment Product.quantity by purchased quantity
    DB-->>BE: Confirm Product updated
    BE->>DB: Create ActivityLog {action: "created", entity: "Purchase"}
    DB-->>BE: Confirm log
    BE-->>FE: Return success response
    FE-->>User: Refresh inventory tables & display toast
```

### 2.4 Sales Flow (Stock Outflow)
Decrements product inventory counts. A safety check prevents negative stock levels. Cancelling a sale rolls back by restoring stock levels.

```mermaid
sequenceDiagram
    autonumber
    actor User as 👤 Operator Browser
    participant FE as 💻 React Frontend
    participant BE as ⚙️ Express Backend
    participant DB as 🗄️ MongoDB Atlas

    User->>FE: Submit Sales order form
    FE->>BE: POST /api/sales {product, quantity, price, customerName}
    Note over BE: Validate JWT auth
    BE->>DB: Find target Product
    DB-->>BE: Return Product doc
    alt Product.quantity < Requested Sales quantity
        BE-->>FE: Return 400 Bad Request ("Insufficient stock level")
        FE-->>User: Display alert: "Out of Stock / Insufficient Quantity"
    else Stock is Available (Product.quantity >= Sales quantity)
        BE->>BE: Calculate totalPrice = quantity * price
        BE->>DB: Save Sale record
        DB-->>BE: Confirm Sale doc
        BE->>DB: Decrement Product.quantity by sold quantity
        DB-->>BE: Confirm Product updated
        BE->>DB: Create ActivityLog {action: "created", entity: "Sale"}
        DB-->>BE: Confirm log
        BE-->>FE: Return success response
        FE-->>User: Refresh dashboard & inventory counts
    end
```

---

## 3. High-Resolution Architecture Diagram

Below is the rendered block diagram showing component layering, communication protocols, and sub-systems:

![StockFlow System Architecture](./stockflow-architecture.png)
