# 🎨 ArtByPravish

**ArtByPravish** is a full-stack e-commerce application for selling handcrafted artwork. It features a modern React frontend, a robust Spring Boot backend, and a MySQL database for persistent storage.

## ✨ Features

- **🛍️ Product Catalog**: Browse artworks by category (Oil Paintings, Watercolors, etc.).
- **🔐 User Authentication**: Secure Login and Registration system.
- **🛒 Shopping Cart**: Add artworks to your cart and manage quantities.
- **❤️ Wishlist**: Save your favorite pieces for later.
- **📱 Responsive Design**: Beautiful UI aimed at providing a premium user experience on all devices.
- **🔍 Search & Filter**: Find artworks easily (Implementation in progress).

## 🛠️ Tech Stack

### Frontend
- **React 18**: UI Library
- **Vite**: Build tool for fast development
- **React Router**: Client-side routing
- **Lucide React**: Beautiful icons
- **CSS3**: Custom styling with modern design principles

### Backend
- **Spring Boot 3**: Java framework for REST APIs
- **Spring Data JPA**: Database abstraction
- **MySQL 8**: Relational database
- **Maven**: Dependency management

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8.0+

### 1. Database Setup
You can use the automated script to set up the database and user:

```bash
./setup-mysql.sh
```

Or manually:
1. Create database `artbypravish`
2. Create user `artapp` with password `artapp123`

### 2. Backend Setup
Navigate to the backend directory and run the application:

```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```
The server will start on `http://localhost:8080`.

### 3. Frontend Setup
Navigate to the frontend directory and start the dev server:

```bash
cd frontend
npm install
npm run dev
```
The application will be accessible at `http://localhost:5173`.

## 📂 Project Structure

```
ArtByPravish/
├── backend/                 # Spring Boot Application
│   ├── src/main/java/       # Java Source Code
│   │   ├── controller/      # REST Controllers (Product, User, Cart, Wishlist)
│   │   ├── model/           # JPA Entities
│   │   ├── repository/      # Data Access Layer
│   │   └── service/         # Business Logic
│   └── src/main/resources/  # Config & SQL Scripts
│
├── frontend/                # React Application
│   ├── src/
│   │   ├── components/      # Reusable UI Components
│   │   ├── pages/           # Page Views (Home, ProductDetail, Account)
│   │   └── services/        # API Integration (api.js)
│
└── documentation/           # Setup Guides & Architecture Docs
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product details |
| POST | `/api/users/register` | Register new user |
| POST | `/api/users/login` | User login |
| GET | `/api/cart/{userId}` | Get user cart |
| POST | `/api/cart/add` | Add item to cart |
| POST | `/api/wishlist/toggle` | Add/Remove from wishlist |

## 📚 Documentation

For more detailed guides, check the project files:
- [Step-by-Step Tutorial](STEP_BY_STEP_TUTORIAL.md)
- [Architecture Overview](ARCHITECTURE.md)
- [MySQL Setup Guide](MYSQL_SETUP_GUIDE.md)

---
Developed by [ArundhatiWandhekar25](https://github.com/ArundhatiWandhekar25)
