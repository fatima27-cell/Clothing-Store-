# Clothing Store Website
The Clothing Store is a web shopping application developed as an OEL for the course (Web Development Technologies).
The website allows customers to browse clothing products, search for products, add items to their cart, and do the checkout. An admin panel is also provided to manage products.
## Live Website
- **Frontend:** https://clothing-store-iota-nine.vercel.app/
- **Admin Panel:** https://clothing-store.whf.bz/admin.php
- **Products API:** https://clothing-store.whf.bz/get_products.php

## Technologies We used
- **Frontend:** React.js, HTML, CSS, JavaScript, Bootstrap
- **Backend:** PHP
- **Database:** MySQL
- **Development Tools:** VS, XAMPP, phpMyAdmin
- **Frontend Hosting:** Vercel
- **Backend Hosting:** GoogieHost
- **Version Control:** Git and GitHub

## Features of the web
### Customer Features
- Browse clothing products.
- View product images and prices.
- Search for products.
- Add products to the shopping cart.
- View cart items and calculate the total price.
- Remove products from the cart.
- Complete a  checkout.
- View order confirmation.
### Admin Features
- Add new products.
- Edit existing products.
- Delete products.
- Manage product information.
## Database Design
The project uses a MySQL database with a `products` table.
The table contains the following fields:

- Product ID
- Product name
- Product category
- Product description
- Product image
- Stock
- Product price

## Project Folder Structure
```text
Clothing Store
  backend
    - admin.php
    - get_product.php
    - config.php
    - clothing_store.sql
  fronted
      public
        - images
      src
        - component
           - footer.jsx
           - Navbar.jsx
           - ProductCard.jsx
           - ProductList.jsx
        - pages
           - App.css
           - App.jsx
           - index.css
           - main.jsx
        - package.json
        - vite.config.js
  - .gitignore
  - README.md

```

## How to Run the Project Locally
### 1. Frontend Setup
- Install Node.js.
- Open the project folder in Visual Studio Code.
- Open the terminal.
- Navigate to the frontend folder:
  - cd frontend
  - npm install
  - Start the development server:
  - npm run dev
  ```
### 2. Backend Setup
- Install and open XAMPP.
- Start Apache and MySQL.
- Import `backend/clothing_store.sql` into phpMyAdmin.
- Configure the database connection in `backend/config.php` using your own local database credentials.
- Place the backend files in the appropriate XAMPP `htdocs` directory.
- Make sure the frontend API URL points to your local PHP backend when testing locally.

## Testing
The following features testing includes :
- Product display and images.
- Product search.
- Add to Cart.
- Cart total calculation.
- Remove products from cart.
- checkout and confirmation.
- Admin add, edit and delete operations.
- PHP and MySQL database connection.
- Live frontend and backend.

## Project Purpose
This project demonstrates the practical use of React.js, PHP, MySQL, API integration, CRUD operations, and frontend deployment in a web development application.
