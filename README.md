📌 Project Title

ShoppyGlobe E-commerce Backend API

📌 Description

A Node.js + Express + MongoDB backend for an e-commerce platform.
Features: Product management, shopping cart, user authentication with JWT.

📌 Features

User registration & login (JWT authentication)

Product CRUD (admin only)

Cart CRUD (user only)

MongoDB integration

📌 Tech Stack

Node.js, Express.js

MongoDB, Mongoose

JWT Authentication

📌 Installation
git clone https://github.com/Katarithanmai27/shoppyglobe-backend.git
cd shoppyglobe-backend
npm install

📌 Environment Variables (.env.example)
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/shoppyglobe
JWT_SECRET=yourSecretKey

📌 Run the Project
npm run dev   # for development
npm start     # for production

📌 API Endpoints

Auth Routes

POST /api/auth/register → Register

POST /api/auth/login → Login

Product Routes

GET /api/products → Get all products

GET /api/products/:id → Get single product

POST /api/products → Add product (admin)

PUT /api/products/:id → Update product (admin)

DELETE /api/products/:id → Delete product (admin)

Cart Routes

POST /api/cart → Add product to cart

GET /api/cart → Get cart items

PUT /api/cart/:id → Update cart item

DELETE /api/cart/:id → Remove cart item

📌 Testing

Screenshots of Thunder Client API tests are inside /screenshots.