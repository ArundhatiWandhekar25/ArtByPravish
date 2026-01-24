# 🎓 Step-by-Step Tutorial: Connecting Your App to MySQL

This tutorial will guide you through connecting your ArtByPravish application to MySQL database, step by step.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- ✅ MySQL installed (`which mysql` should show a path)
- ✅ Java 17+ installed
- ✅ Maven installed
- ✅ Node.js and npm installed
- ✅ Your ArtByPravish project ready

---

## 🚀 Step 1: Start MySQL Service

First, let's make sure MySQL is running:

```bash
# Check if MySQL is running
brew services list | grep mysql

# If not running, start it
brew services start mysql
```

**Expected output:** You should see `mysql` with status `started`

---

## 🗄️ Step 2: Create the Database

Now let's create the database for our application:

```bash
# Navigate to your project
cd /Users/wandheka/Desktop/ArtByPravish

# Login to MySQL (you'll be prompted for password)
mysql -u root -p
```

**Note:** If you haven't set a root password, just press Enter when prompted.

Once logged in, run these SQL commands:

```sql
-- Create the database
CREATE DATABASE artbypravish;

-- Create a user for the application
CREATE USER 'artapp'@'localhost' IDENTIFIED BY 'artapp123';

-- Give the user permissions
GRANT ALL PRIVILEGES ON artbypravish.* TO 'artapp'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;

-- Verify the database was created
SHOW DATABASES;

-- You should see 'artbypravish' in the list
-- Exit MySQL
EXIT;
```

**Alternative:** Use the automated script:
```bash
mysql -u root -p < backend/setup-database.sql
```

---

## ✅ Step 3: Verify Database Connection

Let's make sure we can connect to the database:

```bash
# Try logging in with the new user
mysql -u artapp -p artbypravish
```

**Password:** `artapp123`

If you can log in successfully, great! Type `EXIT;` to leave MySQL.

---

## 🔧 Step 4: Configure the Backend

The backend is already configured! Let's verify the configuration:

```bash
# View the MySQL configuration
cat backend/src/main/resources/application-mysql.properties
```

You should see:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/artbypravish...
spring.datasource.username=artapp
spring.datasource.password=artapp123
```

**Note:** The configuration is already done for you!

---

## 📦 Step 5: Build the Backend

Now let's build the backend application:

```bash
# Navigate to backend directory
cd backend

# Clean and build the project
mvn clean install
```

**Expected output:** You should see `BUILD SUCCESS` at the end.

**If you see errors:**
- Make sure Java 17+ is installed: `java -version`
- Make sure Maven is installed: `mvn -version`
- Check internet connection (Maven downloads dependencies)

---

## 🚀 Step 6: Start the Backend with MySQL

Now let's start the backend server:

```bash
# Make sure you're in the backend directory
cd /Users/wandheka/Desktop/ArtByPravish/backend

# Start the application with MySQL profile
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

**What to look for:**
1. You should see logs scrolling
2. Look for: `Started OrderApplication in X seconds`
3. Look for: `Hibernate: create table products` (first time only)
4. Look for: SQL INSERT statements (loading sample data)

**Keep this terminal open!** The backend is now running.

---

## 🔍 Step 7: Verify the Backend is Working

Open a **new terminal** and test the API:

```bash
# Test if backend is responding
curl http://localhost:8080/api/products
```

**Expected output:** You should see JSON data with 8 products.

If you see product data, congratulations! Your backend is connected to MySQL! 🎉

---

## 📊 Step 8: Check the Database

Let's verify the data is actually in MySQL:

```bash
# Login to MySQL
mysql -u artapp -p artbypravish
# Password: artapp123
```

Run these SQL commands:

```sql
-- Show all tables
SHOW TABLES;
-- You should see: products

-- View the table structure
DESCRIBE products;

-- Count the products
SELECT COUNT(*) FROM products;
-- You should see: 8

-- View all products
SELECT id, name, price, category FROM products;

-- Exit
EXIT;
```

---

## 🎨 Step 9: Update the Frontend (Optional)

Now you can update your frontend to fetch data from the API instead of using dummy data.

### Option A: Use the Example File

```bash
# Copy the example file
cp frontend/src/pages/Home-with-API.jsx.example frontend/src/pages/Home.jsx
```

### Option B: Manual Update

1. Open `frontend/src/pages/Home.jsx`
2. Add this import at the top:
   ```javascript
   import { productAPI } from '../services/api';
   ```
3. Replace the dummy data with API call:
   ```javascript
   const [products, setProducts] = useState([]);
   
   useEffect(() => {
     productAPI.getAllProducts()
       .then(data => setProducts(data))
       .catch(error => console.error(error));
   }, []);
   ```

---

## 🌐 Step 10: Start the Frontend

In a **new terminal**:

```bash
# Navigate to frontend directory
cd /Users/wandheka/Desktop/ArtByPravish/frontend

# Start the development server
npm run dev
```

**Expected output:**
```
  VITE v... ready in ... ms

  ➜  Local:   http://localhost:5173/
```

Open your browser and go to: `http://localhost:5173`

---

## ✅ Step 11: Verify Everything Works

You should now have:
1. ✅ MySQL running with `artbypravish` database
2. ✅ Backend running on `http://localhost:8080`
3. ✅ Frontend running on `http://localhost:5173`
4. ✅ Products displayed on the homepage (from database!)

---

## 🧪 Step 12: Test CRUD Operations

### Create a New Product

```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Artwork",
    "description": "This is a test",
    "price": 5000.00,
    "imageUrl": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500",
    "category": "Oil Painting",
    "artist": "Test Artist"
  }'
```

### View the New Product

```bash
# Get all products (should now have 9)
curl http://localhost:8080/api/products
```

### Update a Product

```bash
curl -X PUT http://localhost:8080/api/products/9 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Artwork",
    "description": "Updated description",
    "price": 6000.00,
    "imageUrl": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500",
    "category": "Oil Painting",
    "artist": "Test Artist"
  }'
```

### Delete a Product

```bash
curl -X DELETE http://localhost:8080/api/products/9
```

---

## 🎯 Summary of What You Did

1. ✅ Started MySQL service
2. ✅ Created `artbypravish` database
3. ✅ Created `artapp` user with password
4. ✅ Built the backend application
5. ✅ Started backend with MySQL profile
6. ✅ Verified API is working
7. ✅ Checked data in MySQL
8. ✅ (Optional) Updated frontend to use API
9. ✅ Tested CRUD operations

---

## 🔄 Daily Workflow

From now on, to work on your project:

### Terminal 1: MySQL (if not auto-starting)
```bash
brew services start mysql
```

### Terminal 2: Backend
```bash
cd /Users/wandheka/Desktop/ArtByPravish/backend
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

### Terminal 3: Frontend
```bash
cd /Users/wandheka/Desktop/ArtByPravish/frontend
npm run dev
```

---

## 🛠️ Troubleshooting Common Issues

### Issue 1: "Access denied for user 'artapp'"

**Solution:**
```bash
mysql -u root -p
```
```sql
ALTER USER 'artapp'@'localhost' IDENTIFIED BY 'artapp123';
FLUSH PRIVILEGES;
EXIT;
```

### Issue 2: "Unknown database 'artbypravish'"

**Solution:**
```bash
mysql -u root -p
```
```sql
CREATE DATABASE artbypravish;
EXIT;
```

### Issue 3: Backend won't start - "Port 8080 already in use"

**Solution:**
```bash
# Find what's using port 8080
lsof -ti:8080

# Kill the process
lsof -ti:8080 | xargs kill -9

# Or change the port in application-mysql.properties
# Add: server.port=8081
```

### Issue 4: "Communications link failure"

**Solution:**
```bash
# Check if MySQL is running
brew services list | grep mysql

# If not running, start it
brew services start mysql

# Wait a few seconds and try again
```

### Issue 5: Frontend shows "Failed to load products"

**Checklist:**
1. Is backend running? Check `http://localhost:8080/api/products` in browser
2. Is MySQL running? Check `brew services list | grep mysql`
3. Check browser console for errors (F12 → Console tab)
4. Verify CORS is enabled in backend (already configured)

---

## 📚 Next Steps

Now that you have MySQL connected, you can:

1. **Add More Features:**
   - User authentication
   - Shopping cart
   - Order management
   - Admin panel

2. **Improve the Database:**
   - Add more tables (users, orders, categories)
   - Add indexes for better performance
   - Implement database backups

3. **Enhance the API:**
   - Add pagination
   - Add search functionality
   - Add filtering and sorting
   - Add image upload

4. **Deploy to Production:**
   - Set up production database
   - Deploy backend to cloud
   - Deploy frontend to Vercel/Netlify

---

## 🎓 Learning Resources

### MySQL
- [MySQL Official Documentation](https://dev.mysql.com/doc/)
- [MySQL Tutorial](https://www.mysqltutorial.org/)

### Spring Boot
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA Guide](https://spring.io/guides/gs/accessing-data-jpa/)

### React
- [React Documentation](https://react.dev/)
- [Fetch API Guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

---

## 🆘 Getting Help

If you're stuck:

1. **Check the logs:**
   - Backend logs in the terminal where you ran `mvn spring-boot:run`
   - Frontend logs in browser console (F12)
   - MySQL logs: `tail -f /opt/homebrew/var/mysql/*.err`

2. **Review the documentation:**
   - `MYSQL_SETUP_GUIDE.md` - Comprehensive guide
   - `DATABASE_QUICKSTART.md` - Quick reference
   - `ARCHITECTURE.md` - System architecture

3. **Common commands:**
   ```bash
   # Check if services are running
   brew services list
   
   # Check if backend is responding
   curl http://localhost:8080/api/products
   
   # Check MySQL connection
   mysql -u artapp -p artbypravish
   ```

---

**Congratulations! 🎉**

You've successfully connected your ArtByPravish application to MySQL database!

Your application now has:
- ✅ Persistent data storage
- ✅ Full CRUD operations
- ✅ RESTful API
- ✅ React frontend connected to backend

Happy coding! 🚀
