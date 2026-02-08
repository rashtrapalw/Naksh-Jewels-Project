# 💎 Naksh Jewels - E-Commerce Assignment

A complete e-commerce application built with **React**, **Node.js + Express**, and **Docker**. Perfect for an internship project!

## 🎯 Project Overview

This is a small yet fully functional e-commerce application featuring:

- **Product Listing Page** - Browse jewelry collection
- **Shopping Cart** - Add/remove items and manage quantities
- **REST APIs** - Backend API for products and cart management
- **Docker Support** - Run everything with one command

## 🛠️ Tech Stack

### Frontend

- **React 18** - UI library
- **React Router** - Navigation
- **Context API** - State management
- **CSS3** - Styling (Flexbox/Grid)

### Backend

- **Node.js** - Runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin handling
- **In-memory database** - Product storage

### DevOps

- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## 📁 Project Structure

```
naksh-jewels-assignment/
│
├── frontend/
│   ├── Dockerfile
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Navbar.css
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductCard.css
│   │   ├── pages/
│   │   │   ├── Products.jsx
│   │   │   ├── Products.css
│   │   │   ├── Cart.jsx
│   │   │   └── Cart.css
│   │   ├── context/
│   │   │   └── CartContext.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── .env
│   ├── .dockerignore
│   └── package.json
│
├── backend/
│   ├── Dockerfile
│   ├── src/
│   │   ├── routes/
│   │   │   ├── productRoutes.js
│   │   │   └── cartRoutes.js
│   │   ├── middleware/
│   │   │   └── validateCart.js
│   │   ├── data.js
│   │   └── server.js
│   ├── .env
│   ├── .dockerignore
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose installed
- OR Node.js 18+ (for local development)

### Option 1: Using Docker (Recommended)

1. **Clone the project**

   ```bash
   git clone https://github.com/yourusername/naksh-jewels-assignment.git
   cd naksh-jewels-assignment
   ```

2. **Run with Docker Compose**

   ```bash
   docker-compose up
   ```

3. **Open in browser**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000`

### Option 2: Local Development

#### Backend Setup

```bash
cd backend
npm install
npm start
# Runs on http://localhost:5000
```

#### Frontend Setup (in new terminal)

```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

## 📚 API Endpoints

### Products

- **GET** `/products` - Get all products
- **GET** `/products/:id` - Get single product

### Cart

- **POST** `/cart` - Add item to cart
  ```json
  {
    "productId": 1,
    "quantity": 2
  }
  ```
- **GET** `/cart` - Get all cart items
- **DELETE** `/cart/:productId` - Remove item from cart

### Health Check

- **GET** `/health` - Server status

## ✨ Features

✅ **Product Listing**

- Display 6 jewelry products with image, name, price
- Responsive grid layout
- Add to cart with instant feedback

✅ **Shopping Cart**

- View all cart items
- Increase/decrease quantity
- Remove items
- Calculate total price
- Order summary with tax & shipping

✅ **State Management**

- Global cart state using Context API
- Persistent cart during session
- Easy to extend with Redux if needed

✅ **Validation**

- Product ID validation
- Quantity validation (must be number > 0)
- Error handling on backend

✅ **Responsive Design**

- Mobile-friendly layout
- Works on all screen sizes
- Optimized grid system

## 🎨 Design Highlights

- **Dark theme** with gold accents
- **Clean UI** - No external CSS library
- **Smooth animations** - Hover effects & transitions
- **Professional styling** - Production-ready CSS
- **Accessible** - Good contrast ratios

## 🐳 Docker Information

### Frontend Container

- Base image: `node:18-alpine`
- Port: 3000
- Runs: React development server

### Backend Container

- Base image: `node:18-alpine`
- Port: 5000
- Runs: Express.js server

### Network

- Named network: `naksh-network`
- Allows frontend to communicate with backend

## 🔍 Example Workflow

1. User visits `http://localhost:3000`
2. Frontend loads and fetches products from `http://backend:5000/products`
3. Products display in a responsive grid
4. User clicks "Add to Cart" → Added to cart state
5. Cart icon shows item count
6. User clicks cart → Views cart page with summary
7. User can increase/decrease quantities or remove items
8. Total price updates automatically

## 📝 Interview Explanation

**How to explain in interview:**

> "I built a small e-commerce application using React and Node.js.
>
> On the frontend, I created two main pages - a product listing page and a cart page. I used React Router for navigation and Context API for global cart state management. The UI is fully responsive and styled with pure CSS using Flexbox and Grid.
>
> On the backend, I implemented REST APIs using Express.js. I created routes for fetching products and managing the cart. I added validation middleware to ensure data integrity - checking that quantity is a valid number and productId exists.
>
> I containerized both services using Docker and set up Docker Compose to run frontend and backend together with one command. This creates isolated environments and simplifies deployment."

## 🎯 What Was Evaluated

✅ **Code Structure** - Clean folder organization
✅ **Working Features** - All functionality works
✅ **APIs** - Proper REST endpoints
✅ **State Management** - Context API usage
✅ **Styling** - Clean, responsive CSS
✅ **Docker** - Runs without errors
✅ **Error Handling** - Try-catch blocks, validation

## 🚀 Next Steps (Optional Enhancements)

- Add MongoDB for persistent data
- Implement user authentication
- Add payment integration
- Create admin panel
- Add product filters & search
- Deploy to AWS/Heroku

## 📞 Support

For questions, check the code comments or review the API endpoints.

## 📄 License

This project is for educational purposes.

---

**Good luck with your interview! 💪**
