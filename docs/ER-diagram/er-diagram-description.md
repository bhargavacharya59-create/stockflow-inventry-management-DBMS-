# Draw.io Compatible ER Diagram Structure Description

This document provides structured text formats designed to easily import and construct the StockFlow Entity-Relationship (ER) diagram inside [Draw.io](https://draw.io).

---

## Method 1: SQL DDL Import (Recommended)

Draw.io features an automatic SQL-to-Diagram parser under **Arrange > Insert > Advanced > SQL...**. 
Copy and paste the clean SQL DDL statements below into the dialog box, and Draw.io will automatically draw the database tables with PK/FK columns and structured field blocks.

```sql
-- USER TABLE
CREATE TABLE User (
    _id VARCHAR(24) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    createdAt TIMESTAMP,
    updatedAt TIMESTAMP
);

-- SUPPLIER TABLE
CREATE TABLE Supplier (
    _id VARCHAR(24) PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    contactPerson VARCHAR(255),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    address TEXT,
    createdBy VARCHAR(24) NOT NULL,
    createdAt TIMESTAMP,
    updatedAt TIMESTAMP,
    FOREIGN KEY (createdBy) REFERENCES User(_id)
);

-- PRODUCT TABLE
CREATE TABLE Product (
    _id VARCHAR(24) PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    quantity INT DEFAULT 0,
    supplier VARCHAR(24) NOT NULL,
    description TEXT,
    createdBy VARCHAR(24) NOT NULL,
    createdAt TIMESTAMP,
    updatedAt TIMESTAMP,
    FOREIGN KEY (supplier) REFERENCES Supplier(_id),
    FOREIGN KEY (createdBy) REFERENCES User(_id)
);

-- PURCHASE TABLE
CREATE TABLE Purchase (
    _id VARCHAR(24) PRIMARY KEY,
    product VARCHAR(24) NOT NULL,
    supplier VARCHAR(24) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    totalPrice DECIMAL(12, 2) NOT NULL,
    purchaseDate TIMESTAMP,
    createdBy VARCHAR(24) NOT NULL,
    createdAt TIMESTAMP,
    updatedAt TIMESTAMP,
    FOREIGN KEY (product) REFERENCES Product(_id),
    FOREIGN KEY (supplier) REFERENCES Supplier(_id),
    FOREIGN KEY (createdBy) REFERENCES User(_id)
);

-- SALE TABLE
CREATE TABLE Sale (
    _id VARCHAR(24) PRIMARY KEY,
    product VARCHAR(24) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    totalPrice DECIMAL(12, 2) NOT NULL,
    customerName VARCHAR(255) NOT NULL,
    saleDate TIMESTAMP,
    createdBy VARCHAR(24) NOT NULL,
    createdAt TIMESTAMP,
    updatedAt TIMESTAMP,
    FOREIGN KEY (product) REFERENCES Product(_id),
    FOREIGN KEY (createdBy) REFERENCES User(_id)
);

-- ACTIVITYLOG TABLE
CREATE TABLE ActivityLog (
    _id VARCHAR(24) PRIMARY KEY,
    user VARCHAR(24) NOT NULL,
    action VARCHAR(255) NOT NULL,
    entityType VARCHAR(50) NOT NULL,
    entityName VARCHAR(255) NOT NULL,
    timestamp TIMESTAMP,
    createdAt TIMESTAMP,
    updatedAt TIMESTAMP,
    FOREIGN KEY (user) REFERENCES User(_id)
);
```

---

## Method 2: CSV Import Configuration

Draw.io supports automatic layout generation from CSV text under **Arrange > Insert > Advanced > CSV...**.
Copy the configuration and comma-separated data block below to generate the tables visually.

```text
# label: %name%
# style: label;fillColor=#282c34;strokeColor=#4b5263;fontColor=#abb2bf;fontStyle=1;fontSize=14;align=left;spacingLeft=10;
# identity: id
# parent: -
# layout: grid
# width: auto
# height: auto
# padding: 15
# ----
id,name,type
User,User,entity
User_id,_id (PK),attribute
User_name,name,attribute
User_email,email (UK),attribute
User_password,password,attribute
User_role,role,attribute
User_created,createdAt,attribute
User_updated,updatedAt,attribute

Supplier,Supplier,entity
Supplier_id,_id (PK),attribute
Supplier_name,name,attribute
Supplier_contact,contactPerson,attribute
Supplier_email,email,attribute
Supplier_phone,phone,attribute
Supplier_address,address,attribute
Supplier_createdby,createdBy (FK),attribute
Supplier_created,createdAt,attribute
Supplier_updated,updatedAt,attribute

Product,Product,entity
Product_id,_id (PK),attribute
Product_name,name,attribute
Product_category,category,attribute
Product_price,price,attribute
Product_quantity,quantity,attribute
Product_supplier,supplier (FK),attribute
Product_desc,description,attribute
Product_createdby,createdBy (FK),attribute
Product_created,createdAt,attribute
Product_updated,updatedAt,attribute

Purchase,Purchase,entity
Purchase_id,_id (PK),attribute
Purchase_product,product (FK),attribute
Purchase_supplier,supplier (FK),attribute
Purchase_quantity,quantity,attribute
Purchase_price,price,attribute
Purchase_total,totalPrice,attribute
Purchase_date,purchaseDate,attribute
Purchase_createdby,createdBy (FK),attribute
Purchase_created,createdAt,attribute
Purchase_updated,updatedAt,attribute

Sale,Sale,entity
Sale_id,_id (PK),attribute
Sale_product,product (FK),attribute
Sale_quantity,quantity,attribute
Sale_price,price,attribute
Sale_total,totalPrice,attribute
Sale_customer,customerName,attribute
Sale_date,saleDate,attribute
Sale_createdby,createdBy (FK),attribute
Sale_created,createdAt,attribute
Sale_updated,updatedAt,attribute

ActivityLog,ActivityLog,entity
Log_id,_id (PK),attribute
Log_user,user (FK),attribute
Log_action,action,attribute
Log_type,entityType,attribute
Log_name,entityName,attribute
Log_time,timestamp,attribute
Log_created,createdAt,attribute
Log_updated,updatedAt,attribute
```

---

## 3. Relationship Connection Rules in Draw.io

Once tables are inserted via SQL or CSV, connect them using **Relation Connectors** (such as Crow's Foot style):

1. **User to Entities**:
   - `User._id` to `Supplier.createdBy` (1-to-many relationship)
   - `User._id` to `Product.createdBy` (1-to-many relationship)
   - `User._id` to `Purchase.createdBy` (1-to-many relationship)
   - `User._id` to `Sale.createdBy` (1-to-many relationship)
   - `User._id` to `ActivityLog.user` (1-to-many relationship)

2. **Supplier to Product/Purchase**:
   - `Supplier._id` to `Product.supplier` (1-to-many relationship)
   - `Supplier._id` to `Purchase.supplier` (1-to-many relationship)

3. **Product to Purchase/Sale**:
   - `Product._id` to `Purchase.product` (1-to-many relationship)
   - `Product._id` to `Sale.product` (1-to-many relationship)
