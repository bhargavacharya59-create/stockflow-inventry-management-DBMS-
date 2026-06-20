# StockFlow - Production Deployment Guide

This document contains step-by-step instructions for deploying the **StockFlow** Inventory Management System to production hosting platforms: **Render** for the Express/Node.js backend database-connected API, and **Vercel** for the React (Vite) frontend application.

---

## 1. MongoDB Atlas Setup (Production Database)

Before launching the backend, you must host your database in the cloud using MongoDB Atlas.

1. **Create an Account**: Register/Sign in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. **Deploy a Free Cluster**: Create a new database deployment selecting the shared **M0** (Free) tier.
3. **Database Access (User)**: Under *Security > Database Access*, create a new database user. Keep credentials secure and choose a password with no special characters that require URL encoding.
4. **Network Access (IP Access List)**: Under *Security > Network Access*, add an IP address. For deployment environments, click **Allow Access from Anywhere** (`0.0.0.0/0`), as Render servers do not have static outbound IPs by default.
5. **Get Connection String**:
   - In your database dashboard, click **Connect** next to your cluster.
   - Choose **Drivers** under *Connect to your application*.
   - Copy the connection string. It will look like this:
     ```text
     mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/stockflow?retryWrites=true&w=majority
     ```
   - Substitute `<username>` and `<password>` with your database user credentials.

---

## 2. Backend Deployment on Render

Render is a robust, developer-friendly platform to host Node.js applications.

### 2.1 Prepare the Codebase
Ensure that the backend's entry point (`server/server.js`) utilizes dynamically assigned ports:
```javascript
const PORT = process.env.PORT || 5000;
```
Ensure CORS is dynamically configured for the client URL in production:
```javascript
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' ? process.env.FRONTEND_URL : '*',
  credentials: true,
};
app.use(cors(corsOptions));
```

### 2.2 Configure Render Web Service
1. Sign in to [Render](https://render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository containing the StockFlow project.
4. Set the following parameters during creation:
   - **Name**: `stockflow-backend` (or similar unique name)
   - **Root Directory**: `server` (Important! This instructs Render to run commands inside the backend folder)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: `Free`

### 2.3 Set Backend Environment Variables
In your Render web service dashboard, navigate to the **Environment** tab and add the following keys:

| Environment Variable Key | Suggested Production Value | Description |
| :--- | :--- | :--- |
| `NODE_ENV` | `production` | Instructs Express to run in production mode. |
| `PORT` | `10000` | Render sets this automatically, but you can explicitly define it. |
| `MONGO_URI` | `mongodb+srv://...` | Your MongoDB Atlas production connection string. |
| `JWT_SECRET` | `generate-a-long-random-string` | A secure, random secret key to sign user login tokens. |
| `FRONTEND_URL` | `https://stockflow-client.vercel.app` | The exact URL of your deployed Vercel frontend. |

5. Click **Save Changes**. Render will automatically trigger a new deployment. Once completed, your backend URL will look like: `https://stockflow-backend.onrender.com`.

---

## 3. Frontend Deployment on Vercel

Vercel is optimized for building and serving frontend static assets, including React apps.

### 3.1 Configure Vercel Project
1. Sign in to [Vercel](https://vercel.com/).
2. Click **Add New > Project** and import your Git repository.
3. Set the following build configuration:
   - **Framework Preset**: `Vite` (Vercel auto-detects this)
   - **Root Directory**: `client` (Important! This instructs Vercel to compile files in the client directory)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### 3.2 Set Frontend Environment Variables
Before launching, expand the **Environment Variables** accordion and add the API connection key:

| Key | Value | Description |
| :--- | :--- | :--- |
| `VITE_API_URL` | `https://stockflow-backend.onrender.com/api` | The base URL of your deployed Render backend API. |

4. Click **Deploy**. Vercel will bundle the React assets and issue a deployment URL (e.g. `https://stockflow-client.vercel.app`).

### 3.3 Add Vercel Router Rules (Single Page App Fallback)
Since StockFlow uses React Router DOM for page routing, reloading any page other than the index route (e.g. `/products`) might result in a Vercel 404 page. 

To prevent this, ensure there is a `client/vercel.json` file to route all subpaths back to `index.html`:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 4. Production Smoke Testing

Once both services are successfully deployed:
1. Open the Vercel frontend URL.
2. Navigate to the Sign Up page and register a new user account.
3. Verify that the request is successfully received by the Render backend (check logs on Render dashboard).
4. Perform basic dashboard actions: register a supplier, create a product, log a purchase stock inflow, and log a client sale.
5. Check if the analytics charts and activity logs update in real-time.
