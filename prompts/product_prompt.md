Read PROJECT_CONTEXT.md and existing StockFlow codebase.

Generate the complete Product Management module for StockFlow.

Requirements:
- MERN stack
- beginner-friendly clean architecture
- follow existing MVC backend structure
- use Bootstrap frontend
- use Axios for API calls
- use protected routes with JWT authentication
- keep code modular and scalable

BACKEND REQUIREMENTS:

Create Product model with:
- name
- category
- price
- quantity
- supplier
- description
- createdBy
- timestamps

Generate:
- Product model
- productController.js
- productRoutes.js
- protected CRUD APIs

Required APIs:
- create product
- get all products
- get single product
- update product
- delete product

Add:
- proper validation
- async/await
- clean error handling
- JWT route protection

FRONTEND REQUIREMENTS:

Generate:
- Products page
- ProductForm component
- Product table UI
- Add/Edit/Delete functionality
- Search functionality
- Responsive Bootstrap UI

Frontend Features:
- product table
- add product modal/form
- edit product
- delete confirmation
- search by name/category
- loading states
- empty states

UI Style:
- modern dashboard style
- Bootstrap cards/tables
- responsive layout
- dark sidebar with light content area

IMPORTANT:
- Keep implementation beginner-friendly
- Do not overengineer
- Do not add Redux
- Do not add advanced state libraries
- Use React hooks only
- Use existing AuthContext/token system

Do not generate sales/purchases yet.
Focus only on Product Management module.