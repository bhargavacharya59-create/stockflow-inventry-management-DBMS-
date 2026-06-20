Read PROJECT_CONTEXT.md and the existing StockFlow codebase.

Generate the Supplier Management, Purchase Management, and Sales Management modules for StockFlow.

Requirements:
- MERN stack
- beginner-friendly clean architecture
- follow existing MVC backend structure
- use Bootstrap frontend
- use Axios for API calls
- use protected routes with JWT authentication
- keep implementation modular and scalable

==================================================
SUPPLIER MANAGEMENT
==================================================

BACKEND:

Create Supplier model with:
- name
- company
- email
- phone
- address
- timestamps

Generate:
- Supplier model
- supplierController.js
- supplierRoutes.js

Required APIs:
- create supplier
- get suppliers
- update supplier
- delete supplier

FRONTEND:

Generate:
- Suppliers page
- supplier table UI
- add/edit/delete supplier forms
- responsive Bootstrap layout

==================================================
PURCHASE MANAGEMENT
==================================================

BACKEND:

Create Purchase model with:
- product
- supplier
- quantity
- purchasePrice
- totalAmount
- purchasedBy
- purchaseDate
- timestamps

Generate:
- Purchase model
- purchaseController.js
- purchaseRoutes.js

IMPORTANT BUSINESS LOGIC:
- creating a purchase should automatically increase product stock quantity
- use MongoDB ObjectId references
- validate required fields
- use async/await
- proper error handling

Required APIs:
- create purchase
- get purchases

FRONTEND:

Generate:
- Purchases page
- purchase form
- purchase history table

Features:
- select product
- select supplier
- enter quantity
- enter purchase price
- auto calculate total amount

==================================================
SALES MANAGEMENT
==================================================

BACKEND:

Create Sale model with:
- product
- quantity
- salePrice
- totalAmount
- soldBy
- saleDate
- timestamps

Generate:
- Sale model
- salesController.js
- salesRoutes.js

IMPORTANT BUSINESS LOGIC:
- creating a sale should automatically reduce product stock quantity
- prevent selling more than available stock
- validate stock before sale
- use proper error handling

Required APIs:
- create sale
- get sales

FRONTEND:

Generate:
- Sales page
- sales form
- sales history table

Features:
- select product
- enter quantity
- auto calculate total amount
- prevent invalid sales

==================================================
DASHBOARD UPDATES
==================================================

Update dashboard analytics to include:
- total sales
- total purchases
- total revenue
- low stock count

Add:
- recent transactions section

==================================================
UI REQUIREMENTS
==================================================

Use:
- Bootstrap tables/cards/forms
- responsive layout
- loading states
- empty states
- modern dashboard UI
- dark sidebar with light content

==================================================
IMPORTANT RULES
==================================================

- Keep implementation beginner-friendly
- Do not use Redux
- Do not overengineer
- Use React hooks only
- Follow existing AuthContext/JWT system
- Keep code modular and understandable

Do not generate deployment logic yet.
Do not generate advanced analytics yet.
Focus only on supplier, purchase, and sales workflow.