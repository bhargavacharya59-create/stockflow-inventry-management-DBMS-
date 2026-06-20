# StockFlow 📦

StockFlow is a modern, responsive, and secure MERN stack Inventory Management System. It enables small to medium enterprises to efficiently track product catalogs, manage supplier directories, record incoming stock shipments (Purchases), track outgoing dispatches (Sales), monitor real-time stock levels, view advanced dashboard analytics, and audit changes through a central Activity Log database.

---

## 🚀 Key Features

* **Authentication & Authorization**: JWT-based secure login and signup flow with persistent user sessions and custom role assignments.
* **Product Catalog**: Full CRUD capabilities for tracking SKU codes, prices, descriptions, and current inventory stock status.
* **Supplier Directory**: Keep tabs on vendor contact profiles, email/phone channels, and associated product supply lines.
* **Purchase Management (Inflows)**: Register supplier transactions to automatically increment active product stock levels, backed by transactional database safety constraint checks.
* **Sales Dispatch (Outflows)**: Record retail client dispatches to automatically decrement product quantities. Built-in error handling blocks orders exceeding current stock balances.
* **Transaction Rollbacks**: Cancel previous purchase or sale records with automated inventory level adjustments and rollback checks.
* **Dashboard Analytics & Chart.js**: Live visualizations of monthly revenue trends, category breakdowns, and alert levels (In Stock, Low Stock, Out of Stock).
* **Audit System (Activity Logs)**: Central database collection mapping every event (User, Action, Entity, Subject, Time) for full accountability.
* **Modern & Collapsible Layout**: Smooth responsive navigation with desktop layouts and drawer sidebars on mobile screens.

---

## 🛠️ Technology Stack

* **Frontend**: React (Vite), React Router v6, Chart.js (`react-chartjs-2`), React Toastify, React Icons, Bootstrap 5.
* **Backend**: Node.js, Express, MongoDB (Mongoose ODM).
* **Security & Auth**: JSON Web Tokens (JWT) for route protection, bcryptjs for password hashing.
* **Environment Control**: dotenv, dynamic CORS.

---

## 📂 Project Structure

```text
StockFlow/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── api/            # Axios API handlers
│   │   ├── components/     # Reusable UI widgets & Forms
│   │   ├── context/        # Global Authentication State Context
│   │   ├── layouts/        # Dashboard layout wraps
│   │   ├── pages/          # Views (Dashboard, Products, Sales, etc.)
│   │   ├── routes/         # Protected and Guest Router handlers
│   │   ├── App.jsx         # App routes mapping & Toast Container
│   │   ├── index.css       # Core styles, glassmorphism, and responsive sidebar
│   │   └── main.jsx        # Entry point
│   ├── .env.example        # Frontend environment variables template
│   └── package.json        # Frontend configuration & dependencies
│
├── server/                 # Express Backend
│   ├── config/             # DB settings
│   ├── controllers/        # Business logic handlers
│   ├── middleware/         # Auth verification and Error middlewares
│   ├── models/             # Mongoose schemas (User, Product, Supplier, Purchase, Sale, ActivityLog)
│   ├── routes/             # REST endpoints (auth, products, suppliers, purchases, sales, dashboard)
│   ├── utils/              # Loggers and helper functions
│   ├── .env.example        # Server configuration template
│   ├── server.js           # Server startup script
│   └── package.json        # Backend configuration & dependencies
```

---

## 💻 Installation & Setup

### Prerequisites
* Node.js (v16+)
* MongoDB Local Instance or MongoDB Atlas URI

### 1. Backend Setup
1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Copy environment configuration:
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` parameters with your MongoDB connection string and your secret keys:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/stockflow
   JWT_SECRET=your_super_secret_jwt_key
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```
5. Start backend in development mode:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to the client folder:
   ```bash
   cd ../client
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Copy environment configuration:
   ```bash
   cp .env.example .env
   ```
4. Verify backend endpoint URL inside `client/.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
5. Start frontend in development mode:
   ```bash
   npm run dev
   ```

---

## 📡 API Overview

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| **POST** | `/api/auth/register` | Create a new user profile | No |
| **POST** | `/api/auth/login` | Login to receive JWT session token | No |
| **GET** | `/api/auth/profile` | Retrive active user credentials | Yes |
| **GET** | `/api/dashboard/stats`| Fetch cards count, activity logs, and chart metrics | Yes |
| **GET** | `/api/products` | Retrieve all inventory products (supports search) | Yes |
| **POST** | `/api/products` | Create a new product listing | Yes |
| **PUT** | `/api/products/:id` | Update an existing product | Yes |
| **DELETE**| `/api/products/:id` | Delete a product | Yes |
| **GET** | `/api/suppliers` | Retrieve registered vendor suppliers | Yes |
| **POST** | `/api/suppliers` | Register a new supplier partner | Yes |
| **POST** | `/api/purchases` | Create purchase record (adds to product inventory) | Yes |
| **DELETE**| `/api/purchases/:id`| Cancel purchase (removes from product inventory) | Yes |
| **POST** | `/api/sales` | Create sales record (deducts from product inventory)| Yes |
| **DELETE**| `/api/sales/:id` | Cancel sale (refunds product inventory) | Yes |

---

## 🎨 Screenshots Section

### 1. User Dashboard Analytics
*High-resolution dashboard displaying Total Products, Active Suppliers, Low Stock warnings, Revenue and Spend metrics, dynamic Chart.js charts, and audit activity feeds.*

### 2. Collapsible Mobile Navigation
*Fully responsive navigation, folding to offcanvas overlay drawers on smartphones and tablet screen widths.*

---

## 🌐 Deployment Links

* **Backend API (Render)**: [https://stockflow-d2bb.onrender.com](https://stockflow-d2bb.onrender.com)
* **Frontend Web App (Vercel)**: [https://stock-flow-lemon.vercel.app](https://stock-flow-lemon.vercel.app)
