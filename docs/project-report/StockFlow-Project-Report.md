# DATABASE MANAGEMENT SYSTEM MINI-PROJECT REPORT
## ON
# STOCKFLOW: CLOUD-BASED INVENTORY MANAGEMENT SYSTEM

<br>
<br>

<div align="center">
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" alt="MongoDB Logo" width="120" height="120">
</div>

<br>
<br>

### Submitted in partial fulfillment of the requirements for the award of the degree of
## Bachelor of Engineering in Computer Science & Engineering

<br>

### Submitted By:
**[Student Name]** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **USN: [Student USN]**

<br>

### Under the Guidance of:
**[Guide Name]**  
[Designation, e.g., Assistant Professor]  
Department of Computer Science & Engineering  

<br>
<br>

<div align="center">
  <h3>DEPARTMENT OF COMPUTER SCIENCE & ENGINEERING</h3>
  <h3>[COLLEGE NAME, E.G., SAPTHAGIRI COLLEGE OF ENGINEERING]</h3>
  <h4>[College Address / Location]</h4>
  <h4>Academic Year: 2025 - 2026</h4>
</div>

---

<div style="page-break-after: always;"></div>

## 2. DEPARTMENT CERTIFICATE

<br>
<br>

<div align="center">
  <h3>[COLLEGE NAME, E.G., SAPTHAGIRI COLLEGE OF ENGINEERING]</h3>
  <h4>DEPARTMENT OF COMPUTER SCIENCE & ENGINEERING</h4>
</div>

<br>
<br>

This is to certify that the Database Management System Mini-Project work entitled **"StockFlow: Cloud-Based Inventory Management System"** is a bonafide work carried out by **[Student Name]** bearing USN **[Student USN]** in partial fulfillment of the requirements for the award of **Bachelor of Engineering in Computer Science & Engineering** during the academic year **2025-2026**. 

It is certified that all corrections/suggestions indicated for internal assessment have been incorporated and the report has been deposited in the department library. The project report has been approved as it satisfies the academic requirements in respect of the Mini-Project work prescribed for the Bachelor of Engineering degree.

<br>
<br>
<br>
<br>

**_____________________**  
**Signature of the Guide**  
[Guide Name]  
[Designation]  

<br>
<br>

**_____________________**  
**Signature of the HOD**  
[HOD Name]  
Professor & Head, CSE  

<br>
<br>

**_____________________**  
**Signature of the Examiners:**  
1. ____________________  
2. ____________________  

---

<div style="page-break-after: always;"></div>

## 3. ACKNOWLEDGEMENT

I express my deepest gratitude to our institution, **[College Name]**, for providing me with the necessary infrastructure and opportunities to complete this DBMS Mini-Project successfully.

I am highly indebted and grateful to our beloved Head of the Department, **[HOD Name]**, Department of Computer Science & Engineering, for their continuous support, encouragement, and guidance throughout the course of this work.

I wish to express my sincere thanks to my project guide, **[Guide Name]**, for their valuable suggestions, expert guidance, and constant monitoring of the progress of this project, which helped me overcome various technical hurdles.

I also extend my sincere thanks to all the teaching and non-teaching staff of the Department of Computer Science & Engineering for their direct and indirect help and encouragement.

Lastly, I would like to thank my parents, family, and peers for their continuous support, moral strength, and valuable feedback during the development phase of the **StockFlow** application.

<br>
<br>
**[Student Name]**  
USN: [Student USN]  
Dept. of Computer Science & Engineering  
[College Name]  

---

<div style="page-break-after: always;"></div>

## 4. ABSTRACT

Effective inventory control is a critical element in the operational efficiency and financial health of modern enterprises. Small-to-medium businesses frequently struggle with inventory tracking, suffering from stockouts due to delayed orders, capital lockup due to overstocking, or errors resulting from manual entry in legacy systems. 

**StockFlow** is a cloud-based inventory management system developed on the modern MERN (MongoDB, Express.js, React, Node.js) stack. It bridges the gap between raw data storage and operational logistics by implementing a centralized relational schema model within a secure, high-performance database cluster. By mapping stock inflows (Purchases) and outflows (Sales) directly to the product catalog, StockFlow guarantees real-time synchronization.

The system incorporates rigorous referential integrity safeguards and transactional controls via MongoDB/Mongoose hooks. For instance, any client sales order exceeding the current stock quantity is blocked, and deleting a supplier associated with active product listings is restricted. Authentication is secured using JSON Web Tokens (JWT) and passwords are saved using bcrypt hashing. Furthermore, an immutable activity log collection records all administrative mutations for complete auditability. The responsive user interface features dynamic interactive charts powered by Chart.js, presenting business metrics like monthly revenue and stock distributions. 

Ultimately, StockFlow replaces manual, error-prone spreadsheets with a single, secure, and automated source of truth, optimizing operations and minimizing overhead.

---

<div style="page-break-after: always;"></div>

## 5. INTRODUCTION

Inventory refers to the goods or materials a business holds for the purpose of resale, manufacture, or operations. Managing inventory is a challenging balancing act: a business must keep enough stock to meet customer demands without over-committing working capital. Traditional inventory management systems rely on manual logging, physical notebooks, or standalone desktop spreadsheets (such as Microsoft Excel). While these methods are easy to start with, they fail to scale, suffer from data duplication, lack multi-user concurrency controls, and provide no structural safeguards to prevent data corruption.

**StockFlow** addresses these challenges by offering a lightweight, cloud-based, and enterprise-ready application designed specifically for modern small-to-medium business operations. The application is built using the MERN stack:

*   **MongoDB Atlas** serves as the cloud database, offering high availability, flexible schema validations, and scalable document storage.
*   **Express.js and Node.js** form the backend API server layer, implementing clean Model-View-Controller (MVC) architecture, secure routing, and logical business operations.
*   **React** forms the frontend presentation layer, delivering a fast, responsive Single Page Application (SPA) styled with **Bootstrap 5** for clean, user-friendly forms, dynamic metric cards, and responsive sidebars.

By automating the tracking of catalog items, supplier coordinates, incoming replenishment logs, and client dispatch logs, StockFlow minimizes manual human intervention, increases accountability, and boosts overall operational speed.

---

<div style="page-break-after: always;"></div>

## 6. OBJECTIVES

The core objectives of the StockFlow DBMS project are:

1.  **Develop a Centralized Database System**: Design and deploy a secure MongoDB database schema to track products, suppliers, purchases, sales, and system logs under a unified data integrity model.
2.  **Ensure Strict Referential and Transactional Integrity**:
    *   Validate stock counts automatically upon recording transactions (preventing negative quantities).
    *   Block deletion of critical supplier entities if they are referenced by active products.
    *   Implement rollback logic to restore stock quantities automatically when a purchase or sale record is deleted.
3.  **Implement Secure Authentication & Access Controls**: Protect backend APIs and client routes using JSON Web Token (JWT) authorization, allowing only registered administrators and staff members to interact with database records.
4.  **Create an Auditable Activity Log System**: Provide complete transparency by logging all write, update, and delete actions performed on the database into an immutable collection.
5.  **Build a Dynamic, Interactive Visual Dashboard**: Generate live analytics, including total product counts, low stock alerts, monthly revenues, and purchase expenditures represented in graphs to facilitate rapid business decision-making.
6.  **Provide High Portability and Cloud Availability**: Host the database (MongoDB Atlas), backend server (Render), and frontend client (Vercel) on cloud platforms to enable access from any browser or device.

---

<div style="page-break-after: always;"></div>

## 7. PROBLEM STATEMENT

Small and medium-sized enterprises (SMEs) face significant hurdles in maintaining accurate inventory levels. The reliance on manual methods or isolated spreadsheets results in several prominent operational and database anomalies:

*   **Data Redundancy and Inconsistency**: Since data is entered multiple times across separate files (e.g., supplier logs, purchase books, and sales sheets), updates to a supplier's contact details or a product's price do not cascade, resulting in mismatching records.
*   **Lack of Real-time Stock Calculations**: Physical audits are required to count active inventory levels since spreadsheets do not automatically update stock counts in real-time when purchases or sales occur.
*   **Negative Stock Discrepancies**: Spreadsheets allow a user to record a sale of 50 items even if only 10 items are physically in stock, leading to negative quantities and broken business logic.
*   **Lack of Relational and Referential Constraints**: A user can delete a supplier record from a spreadsheet, leaving the products supplied by that vendor orphaned, without any vendor origin detail.
*   **Absence of Audit Logs and Security**: In shared spreadsheet environments, there is no history tracking who created, updated, or deleted a purchase/sale record, rendering the system vulnerable to unauthorized tampering.
*   **Limited Collaboration**: Standard spreadsheets do not support concurrent, role-based multi-user environments with encrypted credential safeguards.

To solve these issues, there is an urgent need for an automated database system that integrates catalog listings with sales, purchases, and audit logging under a strict validation framework.

---

<div style="page-break-after: always;"></div>

## 8. EXISTING SYSTEM

The existing systems commonly used by target small businesses represent legacy database models or manual logging sheets.

### 8.1 Physical Ledger Books
*   **Description**: Staff members write down product arrivals and client sales in physical books.
*   **Limitations**:
    *   Highly vulnerable to physical damage, loss, or theft.
    *   Searching for past records is time-consuming, requiring manual browsing through pages.
    *   Calculation errors are extremely common when calculating total stock values or daily revenues.
    *   Absolutely no data safety or security.

### 8.2 Desktop Spreadsheets (e.g., Microsoft Excel, Google Sheets)
*   **Description**: Local data sheets are maintained on a desktop computer.
*   **Limitations**:
    *   **No Multi-user Sync**: Simultaneous modifications by different staff members lead to file version conflicts.
    *   **No Referential Integrity**: Excel does not block a user from deleting a supplier while keeping their products in the sheets.
    *   **Validation Bypassing**: Cells accept arbitrary inputs, leading to text strings being entered in numeric quantity fields.
    *   **Security Risks**: Passwords, if any, are weak, and the entire database is easily copied, modified, or deleted without authorization.

---

<div style="page-break-after: always;"></div>

## 9. PROPOSED SYSTEM

The proposed system, **StockFlow**, is a cloud-based inventory database application designed to eliminate the limitations of the existing systems.

### 9.1 Key Features & Enhancements
*   **Cloud Architecture**: By using MongoDB Atlas, the database is hosted securely in the cloud, allowing multiple authenticated users to access and update inventory counts concurrently.
*   **Automatic Stock Synced Calculations**: When a purchase is registered, the system automatically increments the inventory of the respective product. When a sale is logged, the system automatically decrements it.
*   **Strict Business Constraint Validations**:
    *   A sale request is rejected at the API level if the requested quantity exceeds the current stock.
    *   Supplier deletions are blocked if they are referenced as foreign keys in any active product documents.
*   **Audit Logging**: The backend tracks every change, recording the actor (user), action (create, update, delete), target entity, and exact timestamp into a collection.
*   **Interactive Visual Dashboard**: A dynamic web page compiles metrics (Low Stock items, Out of Stock items, total revenues, and purchases) and visualizes them using charts.
*   **Role-based Security**: Users are authenticated via JWTs, ensuring only authorized personnel can execute database writes, updates, or deletions.

---

<div style="page-break-after: always;"></div>

## 10. TECHNOLOGIES USED

StockFlow is built using a modern technology stack that ensures scalability, speed, and safety.

### 10.1 Frontend Technologies
*   **React**: A component-based JavaScript library for building fast Single Page Applications (SPAs).
*   **Bootstrap 5**: CSS framework used for designing responsive layouts, form grids, cards, modals, and navigation sidebars.
*   **Chart.js & React-Chartjs-2**: Libraries used to render interactive line graphs and doughnut charts representing sales trends and stock allocations.
*   **React Router DOM v6**: Used for configuring protected front-end page routes (e.g., redirecting unauthenticated users to the Login page).
*   **Axios**: Promise-based HTTP client for making API requests to the Node.js backend.
*   **React Toastify**: Used to show non-intrusive notifications for validation errors, successful operations, or login failures.

### 10.2 Backend Technologies
*   **Node.js**: Asynchronous event-driven JavaScript runtime environment.
*   **Express.js**: Minimalist web framework for Node.js used to build robust RESTful API endpoints.
*   **Mongoose ODM**: Object Data Modeling library for MongoDB, providing schema validations, middle-ware hooks, and relational-like queries.
*   **JSON Web Tokens (JWT)**: Used for stateless secure token-based user authentication.
*   **Bcrypt.js**: Cryptographic library used to hash user passwords securely before storing them.

### 10.3 Database & Cloud Hosting Platforms
*   **MongoDB Atlas**: Fully-managed cloud NoSQL database that holds all collection records.
*   **Render**: Cloud platform hosting the backend Express API.
*   **Vercel**: Cloud platform hosting the compiled frontend React client app assets.

---

<div style="page-break-after: always;"></div>

## 11. SYSTEM ARCHITECTURE

The StockFlow system follows a **3-Tier Architecture** (Presentation, Business Logic, and Data Storage layers), separating concerns and ensuring clean code maintenance.

```mermaid
graph TD
    subgraph Presentation Layer - Vercel
        UI[React UI Client] <--> Router[React Router DOM]
        Router <--> AxiosClient[Axios API Client]
    end
    
    subgraph Business Logic Layer - Render
        Server[Express Server] <--> AuthMid[Auth Middleware]
        AuthMid <--> Controllers[Module Controllers]
        Controllers <--> Models[Mongoose Models]
    end
    
    subgraph Data Storage Layer - MongoDB Atlas
        DB[(MongoDB Database)]
    end
    
    AxiosClient <--> |HTTP Requests + JWT Header| Server
    Models <--> |Queries / Validations| DB
```

### 11.1 Presentation Layer (Frontend)
The user interacts with a responsive React dashboard. The client routes requests using React Router DOM. Axios client sends HTTP requests, embedding the user's JWT token in the `Authorization` header.

### 11.2 Business Logic Layer (Backend API)
The Express server receives requests. Protected routes pass through the Auth Middleware to verify the JWT token's signature. Once authorized, the request is routed to the corresponding Controller, which contains the business logic, applies structural validations, and interfaces with Mongoose models.

### 11.3 Data Storage Layer (Database)
The MongoDB instance stores all records. Mongoose maps the documents, enforces validations, and executes transactions.

---

<div style="page-break-after: always;"></div>

## 12. DATABASE DESIGN

The database is built on MongoDB, structured using Mongoose schemas to represent relations, keys, types, and validation rules.

### 12.1 Users Collection (`users`)
Stores details of administrative and staff profiles.

| Field Name | Data Type | Key Type | Validations & Constraints |
| :--- | :--- | :---: | :--- |
| `_id` | `ObjectId` | PK | Auto-generated by MongoDB |
| `name` | `String` | | Required, trimmed |
| `email` | `String` | Unique | Required, unique, trimmed, lowercase validation |
| `password` | `String` | | Required, hashed via bcrypt |
| `role` | `String` | | Enum: `['admin', 'staff']`, default: `'staff'` |
| `createdAt` | `Date` | | Auto-generated timestamp |
| `updatedAt` | `Date` | | Auto-generated timestamp |

### 12.2 Suppliers Collection (`suppliers`)
Tracks vendors supplying products to the business.

| Field Name | Data Type | Key Type | Validations & Constraints |
| :--- | :--- | :---: | :--- |
| `_id` | `ObjectId` | PK | Auto-generated by MongoDB |
| `name` | `String` | Unique | Required, unique, trimmed |
| `contactPerson`| `String` | | Optional |
| `email` | `String` | | Required, trimmed |
| `phone` | `String` | | Required |
| `address` | `String` | | Optional |
| `createdBy` | `ObjectId` | FK | References `users` collection |
| `createdAt` | `Date` | | Auto-generated timestamp |
| `updatedAt` | `Date` | | Auto-generated timestamp |

### 12.3 Products Collection (`products`)
Houses catalog details, price listings, and active stock counts.

| Field Name | Data Type | Key Type | Validations & Constraints |
| :--- | :--- | :---: | :--- |
| `_id` | `ObjectId` | PK | Auto-generated by MongoDB |
| `name` | `String` | Unique | Required, unique, trimmed |
| `sku` | `String` | Unique | Required, unique, trimmed |
| `description` | `String` | | Optional |
| `category` | `String` | | Required |
| `price` | `Number` | | Required, minimum: `0` |
| `quantity` | `Number` | | Required, default: `0`, minimum: `0` |
| `supplier` | `ObjectId` | FK | References `suppliers` collection |
| `createdBy` | `ObjectId` | FK | References `users` collection |
| `createdAt` | `Date` | | Auto-generated timestamp |
| `updatedAt` | `Date` | | Auto-generated timestamp |

<div style="page-break-after: always;"></div>

### 12.4 Purchases Collection (`purchases`)
Logs details of product replenishment shipments.

| Field Name | Data Type | Key Type | Validations & Constraints |
| :--- | :--- | :---: | :--- |
| `_id` | `ObjectId` | PK | Auto-generated by MongoDB |
| `product` | `ObjectId` | FK | References `products` collection |
| `supplier` | `ObjectId` | FK | References `suppliers` collection |
| `quantity` | `Number` | | Required, minimum: `1` |
| `price` | `Number` | | Required, minimum: `0` |
| `totalPrice` | `Number` | | Required, auto-calculated on save |
| `purchaseDate` | `Date` | | Default: `Date.now` |
| `createdBy` | `ObjectId` | FK | References `users` collection |
| `createdAt` | `Date` | | Auto-generated timestamp |
| `updatedAt` | `Date` | | Auto-generated timestamp |

### 12.5 Sales Collection (`sales`)
Tracks outgoing dispatches to customers.

| Field Name | Data Type | Key Type | Validations & Constraints |
| :--- | :--- | :---: | :--- |
| `_id` | `ObjectId` | PK | Auto-generated by MongoDB |
| `product` | `ObjectId` | FK | References `products` collection |
| `customerName` | `String` | | Required, trimmed |
| `quantity` | `Number` | | Required, minimum: `1` |
| `price` | `Number` | | Required, minimum: `0` |
| `totalPrice` | `Number` | | Required, auto-calculated on save |
| `saleDate` | `Date` | | Default: `Date.now` |
| `createdBy` | `ObjectId` | FK | References `users` collection |
| `createdAt` | `Date` | | Auto-generated timestamp |
| `updatedAt` | `Date` | | Auto-generated timestamp |

### 12.6 Activity Logs Collection (`activitylogs`)
Tracks administrative changes, auth profiles, and inventory modifications.

| Field Name | Data Type | Key Type | Validations & Constraints |
| :--- | :--- | :---: | :--- |
| `_id` | `ObjectId` | PK | Auto-generated by MongoDB |
| `user` | `String` | | Required (Name of the operator) |
| `action` | `String` | | Required (e.g., `'created'`, `'deleted'`, `'updated'`) |
| `entityType` | `String` | | Required (e.g., `'Product'`, `'Sale'`, `'Supplier'`) |
| `entityName` | `String` | | Required (A descriptive name of the modified object) |
| `date` | `Date` | | Default: `Date.now` |

---

<div style="page-break-after: always;"></div>

## 13. ENTITY RELATIONSHIP (ER) DIAGRAM EXPLANATION

To enforce structure, we establish logical links between collections using Mongoose references (`ref`), which act as foreign keys.

### 13.1 ER Diagram

```mermaid
erDiagram
    USERS ||--o{ PRODUCTS : "creates (createdBy)"
    USERS ||--o{ SUPPLIERS : "registers (createdBy)"
    USERS ||--o{ PURCHASES : "records (createdBy)"
    USERS ||--o{ SALES : "records (createdBy)"
    
    SUPPLIERS ||--o{ PRODUCTS : "supplies (supplier)"
    SUPPLIERS ||--o{ PURCHASES : "fulfills (supplier)"
    
    PRODUCTS ||--o{ PURCHASES : "replenished in (product)"
    PRODUCTS ||--o{ SALES : "sold in (product)"
```

### 13.2 Relationship Explanations
1.  **Users to Other Entities**: A user acts as the administrative operator. Each Supplier, Product, Purchase, and Sale contains a `createdBy` field referencing the `_id` of the User who registered the record.
2.  **Supplier to Product**: A supplier supplies products. Each Product holds a `supplier` foreign key referencing the `_id` of a Supplier.
3.  **Supplier to Purchase**: A supplier fulfills purchases. Each Purchase contains a `supplier` foreign key referencing the `_id` of a Supplier.
4.  **Product to Purchase & Sale**: A product is the central item of inventory. Each purchase transaction (Purchase) and sales transaction (Sale) contains a `product` foreign key referencing the `_id` of the target Product.

### 13.3 Referential Integrity Rules & Operations Logic
*   **Supplier Deletion Block**: If an administrator attempts to delete a Supplier, the system queries the `products` collection. If any product is found with a `supplier` field matching the supplier's `_id`, the deletion is rejected with a `400 Bad Request` error to prevent orphaned products.
*   **Purchase Stock Addition**: Creating a purchase automatically increments the target product's `quantity` value. If the purchase is cancelled (deleted), the system verifies that the product's quantity will not fall below zero before decrementing the quantity and deleting the purchase.
*   **Sales Stock Reduction**: When creating a sale, the system checks if the product's `quantity` is greater than or equal to the sales quantity. If yes, the sale is recorded, and the product's `quantity` is decremented. If no, the request is rejected. If a sale is deleted, the quantity is returned to the product stock level.

---

<div style="page-break-after: always;"></div>

## 14. MODULES DESCRIPTION

StockFlow is structured into six fully integrated functional modules:

### 14.1 Authentication Module
*   **Purpose**: Manages user registration, login, and authorization.
*   **Functionality**:
    *   Registers new administrators and staff members.
    *   Encrypts passwords using bcrypt hashing.
    *   Issues JWTs upon successful login to authorize client requests.
    *   Provides token authentication for front-end session persistence.

### 14.2 Analytics Dashboard Module
*   **Purpose**: Consolidates business statistics.
*   **Functionality**:
    *   Displays cards with counts: Total Products, Active Suppliers, Low Stock warnings, Revenue, and Spend.
    *   Renders a Monthly Revenue Trend line chart.
    *   Renders a Doughnut chart showing product allocations by category.
    *   Shows a list of the 5 most recent activity logs and low stock alerts.

### 14.3 Product Management Module
*   **Purpose**: Tracks items in the catalog.
*   **Functionality**:
    *   Supports creation, read, update, and deletion (CRUD) of product records.
    *   Enforces unique constraints on SKU codes.
    *   Assigns category, price, and initial stock quantities to items.
    *   Displays product detail tables with built-in search filters.

### 14.4 Supplier Management Module
*   **Purpose**: Organizes contact directories for suppliers.
*   **Functionality**:
    *   Enables registration and updating of supplier contact details.
    *   Protects database integrity by blocking supplier deletion if active products are associated with them.

### 14.5 Purchase Management Module (Inflows)
*   **Purpose**: Logs incoming inventory restock orders.
*   **Functionality**:
    *   Creates a purchase order record referencing a product and a supplier.
    *   Automatically increments the product's active quantity.
    *   Supports deletion of purchase records with automatic stock subtraction.

### 14.6 Sales Management Module (Outflows)
*   **Purpose**: Logs client dispatches.
*   **Functionality**:
    *   Creates sales orders detailing customer names, products, prices, and quantities.
    *   Enforces checks to prevent negative stock quantities.
    *   Decrements stock quantities upon successful checkout.
    *   Allows order cancellation, automatically returning items to active stock.

---

<div style="page-break-after: always;"></div>

## 15. API ARCHITECTURE

StockFlow uses a secure, structured REST API. All endpoints are grouped by resource and protected by JWT auth (except login/register).

### 15.1 API Endpoint Directory

| Module | HTTP Method | Endpoint | Description | Auth Required |
| :--- | :---: | :--- | :--- | :---: |
| **Auth** | `POST` | `/api/auth/register` | Register a new user account | No |
| | `POST` | `/api/auth/login` | Log in and receive a JWT token | No |
| | `GET` | `/api/auth/profile` | Retrieve details of the active user | Yes |
| **Dashboard** | `GET` | `/api/dashboard/stats` | Retrieve metrics, trends, and recent logs | Yes |
| **Products** | `GET` | `/api/products` | Retrieve all products (with search query) | Yes |
| | `POST` | `/api/products` | Create a new product | Yes |
| | `GET` | `/api/products/:id` | Retrieve detailed product info | Yes |
| | `PUT` | `/api/products/:id` | Update product details | Yes |
| | `DELETE`| `/api/products/:id` | Delete product | Yes |
| **Suppliers** | `GET` | `/api/suppliers` | Retrieve registered suppliers | Yes |
| | `POST` | `/api/suppliers` | Add a new supplier partner | Yes |
| | `GET` | `/api/suppliers/:id`| Retrieve details of a supplier | Yes |
| | `PUT` | `/api/suppliers/:id`| Update supplier coordinates | Yes |
| | `DELETE`| `/api/suppliers/:id`| Delete supplier (rejection check applied) | Yes |
| **Purchases** | `GET` | `/api/purchases` | Retrieve incoming stock logs | Yes |
| | `POST` | `/api/purchases` | Log purchase (increments stock) | Yes |
| | `GET` | `/api/purchases/:id`| Retrieve specific purchase log | Yes |
| | `DELETE`| `/api/purchases/:id`| Cancel purchase (decrements stock) | Yes |
| **Sales** | `GET` | `/api/sales` | Retrieve client dispatches | Yes |
| | `POST` | `/api/sales` | Log sale (decrements stock) | Yes |
| | `GET` | `/api/sales/:id` | Retrieve specific sale log | Yes |
| | `DELETE`| `/api/sales/:id` | Cancel sale (restores stock) | Yes |

### 15.2 Authentication Flow Diagram
```text
[ React UI Client ]  --- 1. POST /api/auth/login --->  [ Express Server ]
[ React UI Client ]  <-- 2. Sends { token: "JWT" } --  [ Express Server ]
         |
    Saves token in LocalStorage
         |
[ React UI Client ]  --- 3. GET /api/products --------> [ Auth Middleware ]
                                (Headers: Bearer JWT)          |
                                                         Checks token &
                                                         validates secret
                                                               |
                                                          If Authorized
                                                               |
[ React UI Client ]  <-- 4. Sends Product Array --------  [ controller ]
```

---

<div style="page-break-after: always;"></div>

## 16. SCREENSHOTS PLACEHOLDERS

For submission, insert high-resolution application screenshots in the spaces designated below.

### 16.1 Login & Signup Screen
```text
+--------------------------------------------------------------+
| [Insert Login Screen Screenshot here]                       |
|                                                              |
| Caption: Fig 16.1: Secure login page with input validation.   |
+--------------------------------------------------------------+
```
*   **Description**: Demonstrates the user authentication interface, requiring email and password credentials, and featuring a redirection option for new users to register.

### 16.2 Analytics Dashboard
```text
+--------------------------------------------------------------+
| [Insert Analytics Dashboard Screenshot here]                |
|                                                              |
| Caption: Fig 16.2: Main Admin Dashboard view with charts.     |
+--------------------------------------------------------------+
```
*   **Description**: Displays metrics cards, the Monthly Revenue line chart, the Category Breakdown doughnut chart, low stock alerts, and the recent activity logs table.

### 16.3 Product Management Catalog
```text
+--------------------------------------------------------------+
| [Insert Products Table Screenshot here]                     |
|                                                              |
| Caption: Fig 16.3: Products list showing search and edit tools.|
+--------------------------------------------------------------+
```
*   **Description**: Displays the product inventory table, detailing SKU numbers, pricing tiers, quantities, categories, and action buttons for updating or deleting records.

<div style="page-break-after: always;"></div>

### 16.4 Supplier Directory
```text
+--------------------------------------------------------------+
| [Insert Suppliers Directory Screenshot here]                |
|                                                              |
| Caption: Fig 16.4: Supplier management panel.                |
+--------------------------------------------------------------+
```
*   **Description**: Shows contact details for partner vendors, including email addresses, phone lines, and registration timestamps.

### 16.5 Purchases Ledger (Stock Inflow)
```text
+--------------------------------------------------------------+
| [Insert Purchases Ledger Screenshot here]                   |
|                                                              |
| Caption: Fig 16.5: Incoming stock registry (Purchases).      |
+--------------------------------------------------------------+
```
*   **Description**: Displays the table recording incoming restock transactions. Each record specifies the product, the supplier, quantity, and total transaction amount.

### 16.6 Sales Dispatches (Stock Outflow)
```text
+--------------------------------------------------------------+
| [Insert Sales Dispatches Screenshot here]                    |
|                                                              |
| Caption: Fig 16.6: Outgoing client sales dispatches.         |
+--------------------------------------------------------------+
```
*   **Description**: Displays retail sales logs detailing customer names, products sold, quantities dispatched, and automatic total price calculations.

### 16.7 Immutable Activity Logs
```text
+--------------------------------------------------------------+
| [Insert Activity Logs Screenshot here]                      |
|                                                              |
| Caption: Fig 16.7: Audit Activity Log records.               |
+--------------------------------------------------------------+
```
*   **Description**: Displays the audit trail documenting administrative changes, specifying the user, action, affected table, and timestamp.

---

<div style="page-break-after: always;"></div>

## 17. ADVANTAGES

The StockFlow system offers several distinct advantages over legacy inventory tracking methods:

1.  **Real-Time Data Synchronization**: Stock quantities update instantly following purchases and sales, eliminating the need for manual calculations.
2.  **Robust Referential Integrity**: Database-level constraints prevent orphans (e.g., blocking supplier deletion if referenced by active products) and protect data consistency.
3.  **Strict Stock Count Safety**: Prevents negative stock counts during sales dispatches at the API level.
4.  **Transaction Rollback Capability**: Automatically corrects inventory levels when a purchase or sales log is deleted.
5.  **Comprehensive Audits**: The Activity Log system provides a detailed record of all database modifications.
6.  **Secure Multi-User Access**: Secured by JWT authorization and bcrypt password hashing.
7.  **Responsive UI**: Optimized for all devices, including desktops, laptops, tablets, and smartphones.
8.  **Cloud-based Availability**: Hosted on cloud infrastructure for secure access from any location.

---

## 18. FUTURE SCOPE

The capabilities of StockFlow can be expanded in several ways:

1.  **Multi-Warehouse Tracking**: Enhance schemas to monitor product stock locations across multiple warehouses.
2.  **Automated Supplier Reordering**: Implement email or API integrations to automatically email purchase requests to suppliers when stock levels drop below a defined threshold.
3.  **Barcode and QR Code Scanner Integration**: Integrate mobile camera scanning APIs to search and register products via barcodes.
4.  **AI-Driven Forecasting**: Implement machine learning models to analyze historic sales trends and forecast future demand.
5.  **Multi-Currency Support**: Expand the sales and purchase tables to process transactions in multiple currencies.
6.  **Export/Import Tools**: Add features to export tables as Excel or CSV sheets, or import product lists in bulk.

---

<div style="page-break-after: always;"></div>

## 19. CONCLUSION

**StockFlow** successfully replaces manual inventory methods with a modern, cloud-based web application. By leveraging the MERN stack and MongoDB Atlas, the system provides a centralized repository for products, suppliers, sales, and purchases, ensuring data consistency and real-time synchronization.

The application achieves robust relational characteristics within a NoSQL database by enforcing constraints at the schema and controller levels. This ensures that stock levels, cash flows, and system activity logs remain synchronized.

Developing StockFlow has provided practical experience in structuring REST APIs, managing database constraints, handling application state, and deploying full-stack web applications. Ultimately, StockFlow offers businesses an efficient tool to optimize inventory control and improve operational oversight.

---

## 20. REFERENCES

### Books
1.  Silberschatz, A., Korth, H. F., & Sudarshan, S. (2019). *Database System Concepts* (7th ed.). McGraw-Hill.
2.  Elmasri, R., & Navathe, S. B. (2015). *Fundamentals of Database Systems* (7th ed.). Pearson.

### Web Resources
1.  **MongoDB Documentation**: [https://www.mongodb.com/docs/](https://www.mongodb.com/docs/)
2.  **Mongoose Schema Guides**: [https://mongoosejs.com/docs/guide.html](https://mongoosejs.com/docs/guide.html)
3.  **React Official Documentation**: [https://react.dev/](https://react.dev/)
4.  **Express.js API Reference**: [https://expressjs.com/](https://expressjs.com/)
5.  **Node.js Runtime Documentation**: [https://nodejs.org/docs/](https://nodejs.org/docs/)
6.  **Bootstrap 5 CSS Framework Docs**: [https://getbootstrap.com/docs/5.3/](https://getbootstrap.com/docs/5.3/)
7.  **Chart.js Documentation**: [https://www.chartjs.org/docs/latest/](https://www.chartjs.org/docs/latest/)
