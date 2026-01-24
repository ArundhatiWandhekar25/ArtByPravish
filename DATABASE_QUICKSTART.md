# 🗄️ MySQL Database Connection - Quick Reference

## Quick Start (3 Steps)

### 1️⃣ Setup Database (One-time)
```bash
./setup-mysql.sh
```
Enter your MySQL root password when prompted.

### 2️⃣ Start Backend
```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

### 3️⃣ Start Frontend
```bash
cd frontend
npm run dev
```

---

## 📋 What Was Configured

### Backend Changes:
- ✅ Added MySQL connector dependency to `pom.xml`
- ✅ Created MySQL configuration in `application-mysql.properties`
- ✅ Enhanced Product model with `artist` field
- ✅ Added complete CRUD operations in ProductController
- ✅ Updated ProductService with all necessary methods
- ✅ Created sample data SQL script

### Database:
- ✅ Database name: `artbypravish`
- ✅ User: `artapp` / Password: `artapp123`
- ✅ Auto-creates `products` table on startup
- ✅ Sample data loaded automatically

---

## 🔌 API Endpoints

Your backend will be available at `http://localhost:8080`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product by ID |
| GET | `/api/products/category/{category}` | Get products by category |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |

---

## 🧪 Test the API

### Get all products:
```bash
curl http://localhost:8080/api/products
```

### Get product by ID:
```bash
curl http://localhost:8080/api/products/1
```

### Create a new product:
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Artwork",
    "description": "Beautiful artwork",
    "price": 9999.00,
    "imageUrl": "https://example.com/image.jpg",
    "category": "Oil Painting",
    "artist": "Pravish Kumar"
  }'
```

---

## 🔄 Switching Between H2 and MySQL

### Use H2 (In-memory, for development):
```bash
mvn spring-boot:run
```

### Use MySQL (Persistent, for production):
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

---

## 🛠️ Manual Database Setup

If the automated script doesn't work:

```bash
# 1. Login to MySQL
mysql -u root -p

# 2. Run these commands
CREATE DATABASE artbypravish;
CREATE USER 'artapp'@'localhost' IDENTIFIED BY 'artapp123';
GRANT ALL PRIVILEGES ON artbypravish.* TO 'artapp'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## 📊 View Database Data

```bash
# Login to database
mysql -u artapp -p artbypravish
# Password: artapp123

# View all products
SELECT * FROM products;

# Count products
SELECT COUNT(*) FROM products;

# Exit
EXIT;
```

---

## 🔧 Troubleshooting

### Backend won't start?
- Check if MySQL is running: `brew services list`
- Verify database exists: `mysql -u artapp -p artbypravish`
- Check logs for specific errors

### Can't connect to database?
- Verify credentials in `application-mysql.properties`
- Make sure MySQL is running on port 3306
- Check if user has proper permissions

### Port 8080 already in use?
- Change port in `application-mysql.properties`: `server.port=8081`
- Or kill the process: `lsof -ti:8080 | xargs kill -9`

---

## 📚 Full Documentation

For complete setup instructions and troubleshooting, see:
- **[MYSQL_SETUP_GUIDE.md](MYSQL_SETUP_GUIDE.md)** - Comprehensive guide

---

## 🎯 Next Steps

1. ✅ Database is set up
2. ✅ Backend has CRUD operations
3. 🔄 Update frontend to fetch from API instead of dummy data
4. 🔄 Add forms to create/edit products
5. 🔄 Implement user authentication
6. 🔄 Deploy to production

---

**Need help?** Check the full guide in `MYSQL_SETUP_GUIDE.md`
