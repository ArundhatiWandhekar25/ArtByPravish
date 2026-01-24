# MySQL Database Setup Guide for ArtByPravish

## 📚 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Backend Configuration](#backend-configuration)
4. [Testing the Connection](#testing-the-connection)
5. [Sample Data Population](#sample-data-population)
6. [Common Issues & Solutions](#common-issues--solutions)

---

## 1. Prerequisites ✅

- MySQL installed (✓ Already installed on your system)
- Java 17+ (✓ Already configured in your project)
- Maven (for building the Spring Boot application)

---

## 2. Database Setup 🗄️

### Step 2.1: Start MySQL Server

```bash
# Start MySQL service
brew services start mysql

# Or if you prefer to run it manually
mysql.server start
```

### Step 2.2: Login to MySQL

```bash
# Login as root user (default password might be empty or 'root')
mysql -u root -p
```

### Step 2.3: Create Database and User

Once logged into MySQL, run these SQL commands:

```sql
-- Create the database
CREATE DATABASE artbypravish;

-- Create a dedicated user for the application
CREATE USER 'artapp'@'localhost' IDENTIFIED BY 'artapp123';

-- Grant all privileges on the database to the user
GRANT ALL PRIVILEGES ON artbypravish.* TO 'artapp'@'localhost';

-- Apply the changes
FLUSH PRIVILEGES;

-- Verify the database was created
SHOW DATABASES;

-- Exit MySQL
EXIT;
```

### Step 2.4: Verify Database Connection

```bash
# Test login with the new user
mysql -u artapp -p artbypravish
# Password: artapp123
```

---

## 3. Backend Configuration ⚙️

### Step 3.1: Add MySQL Dependency to pom.xml

Add the MySQL connector dependency to your `backend/pom.xml`:

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <scope>runtime</scope>
</dependency>
```

### Step 3.2: Update application.properties

Replace the H2 configuration with MySQL configuration in `backend/src/main/resources/application.properties`:

```properties
# Application Name
spring.application.name=artbypravish

# MySQL Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/artbypravish?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=artapp
spring.datasource.password=artapp123
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
spring.jpa.properties.hibernate.format_sql=true

# Server Configuration
server.port=8080

# CORS Configuration (for frontend)
spring.web.cors.allowed-origins=http://localhost:5173,http://localhost:3000
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allowed-headers=*
```

### Step 3.3: Update Product Model (if needed)

Your current Product model looks good. Here's the enhanced version with artist field:

```java
package com.antarpath.order.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(length = 1000)
    private String description;
    
    @Column(nullable = false)
    private Double price;
    
    private String imageUrl;
    
    private String category;
    
    private String artist;
}
```

---

## 4. Testing the Connection 🧪

### Step 4.1: Clean and Build the Project

```bash
cd backend
mvn clean install
```

### Step 4.2: Run the Application

```bash
mvn spring-boot:run
```

### Step 4.3: Verify Tables Were Created

In a new terminal, connect to MySQL and check:

```bash
mysql -u artapp -p artbypravish
```

```sql
-- Show all tables
SHOW TABLES;

-- Describe the products table
DESCRIBE products;

-- Exit
EXIT;
```

---

## 5. Sample Data Population 📊

### Option A: Using SQL Script

Create a file `backend/src/main/resources/data.sql`:

```sql
-- Insert sample artwork data
INSERT INTO products (name, description, price, image_url, category, artist) VALUES
('Sunset Dreams', 'A vibrant oil painting capturing the essence of a golden sunset', 12999.00, 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&h=500&fit=crop', 'Oil Painting', 'Pravish Kumar'),
('Abstract Emotions', 'Bold strokes and vivid colors expressing raw emotions', 8999.00, 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=500&fit=crop', 'Acrylic Painting', 'Pravish Kumar'),
('Serene Landscape', 'Peaceful countryside scene in delicate watercolors', 15999.00, 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=500&h=500&fit=crop', 'Watercolor', 'Pravish Kumar'),
('Urban Poetry', 'Contemporary urban art with mixed media techniques', 10999.00, 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=500&h=500&fit=crop', 'Mixed Media', 'Pravish Kumar'),
('Floral Symphony', 'Beautiful floral composition in rich oil colors', 9999.00, 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=500&h=500&fit=crop', 'Oil Painting', 'Pravish Kumar'),
('Mystic Mountains', 'Majestic mountain range with dramatic lighting', 13999.00, 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=500&h=500&fit=crop', 'Acrylic Painting', 'Pravish Kumar'),
('Ocean Whispers', 'Tranquil ocean waves in soothing watercolor tones', 11999.00, 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=500&h=500&fit=crop', 'Watercolor', 'Pravish Kumar'),
('Golden Hour', 'Captivating golden hour landscape with warm hues', 14999.00, 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=500&h=500&fit=crop', 'Oil Painting', 'Pravish Kumar');
```

Add this to `application.properties`:
```properties
spring.jpa.defer-datasource-initialization=true
spring.sql.init.mode=always
```

### Option B: Using REST API

Once your backend is running, you can use curl or Postman:

```bash
# Example: Add a product via API
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sunset Dreams",
    "description": "A vibrant oil painting capturing the essence of a golden sunset",
    "price": 12999.00,
    "imageUrl": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&h=500&fit=crop",
    "category": "Oil Painting",
    "artist": "Pravish Kumar"
  }'
```

### Option C: Direct MySQL Insert

```bash
mysql -u artapp -p artbypravish
```

Then paste the INSERT statements from Option A.

---

## 6. Common Issues & Solutions 🔧

### Issue 1: "Access denied for user"
**Solution:** 
- Verify username and password in application.properties
- Make sure you granted privileges correctly
- Try resetting the password:
  ```sql
  ALTER USER 'artapp'@'localhost' IDENTIFIED BY 'artapp123';
  FLUSH PRIVILEGES;
  ```

### Issue 2: "Unknown database 'artbypravish'"
**Solution:**
- Make sure you created the database
- Verify database name spelling in application.properties

### Issue 3: "Communications link failure"
**Solution:**
- Check if MySQL is running: `brew services list`
- Start MySQL: `brew services start mysql`

### Issue 4: "Table doesn't exist"
**Solution:**
- Make sure `spring.jpa.hibernate.ddl-auto=update` is set
- Check application logs for errors during startup

### Issue 5: Port 8080 already in use
**Solution:**
- Change port in application.properties: `server.port=8081`
- Or kill the process using port 8080

---

## 🎯 Quick Start Commands

```bash
# 1. Start MySQL
brew services start mysql

# 2. Create database (one-time setup)
mysql -u root -p < setup.sql

# 3. Navigate to backend
cd backend

# 4. Build the project
mvn clean install

# 5. Run the application
mvn spring-boot:run

# 6. In another terminal, start frontend
cd ../frontend
npm run dev
```

---

## 📝 Next Steps

1. ✅ Set up MySQL database
2. ✅ Configure Spring Boot to use MySQL
3. ✅ Test the connection
4. ✅ Populate sample data
5. 🔄 Update frontend to fetch data from backend API
6. 🔄 Implement CRUD operations in frontend
7. 🔄 Add authentication (optional)
8. 🔄 Deploy to production

---

## 🔗 Useful MySQL Commands

```sql
-- View all products
SELECT * FROM products;

-- Count products
SELECT COUNT(*) FROM products;

-- Find products by category
SELECT * FROM products WHERE category = 'Oil Painting';

-- Update a product
UPDATE products SET price = 11999.00 WHERE id = 1;

-- Delete a product
DELETE FROM products WHERE id = 1;

-- Drop all data (careful!)
TRUNCATE TABLE products;
```

---

## 📞 Support

If you encounter any issues:
1. Check the application logs
2. Verify MySQL is running
3. Test database connection manually
4. Review the configuration files

Good luck with your ArtByPravish application! 🎨
