# 🏗️ ArtByPravish - System Architecture

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                        │
│                     http://localhost:5173                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────────┐ │
│  │   Home.jsx   │      │  Navbar.jsx  │      │  Footer.jsx  │ │
│  └──────┬───────┘      └──────────────┘      └──────────────┘ │
│         │                                                       │
│         │ uses                                                  │
│         ▼                                                       │
│  ┌──────────────┐                                              │
│  │   api.js     │  ◄─── API Service Module                     │
│  └──────┬───────┘                                              │
│         │                                                       │
└─────────┼───────────────────────────────────────────────────────┘
          │
          │ HTTP Requests (fetch)
          │ GET, POST, PUT, DELETE
          │
          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Spring Boot)                        │
│                     http://localhost:8080                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              ProductController.java                       │  │
│  │  @RestController                                          │  │
│  │  @RequestMapping("/api/products")                         │  │
│  │  @CrossOrigin                                             │  │
│  │                                                           │  │
│  │  • GET    /api/products              → getAllProducts()  │  │
│  │  • GET    /api/products/{id}         → getProductById()  │  │
│  │  • GET    /api/products/category/... → getByCategory()   │  │
│  │  • POST   /api/products              → createProduct()   │  │
│  │  • PUT    /api/products/{id}         → updateProduct()   │  │
│  │  • DELETE /api/products/{id}         → deleteProduct()   │  │
│  └────────────────────┬─────────────────────────────────────┘  │
│                       │                                         │
│                       │ calls                                   │
│                       ▼                                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              ProductService.java                          │  │
│  │  @Service                                                 │  │
│  │                                                           │  │
│  │  • getAllProducts()                                       │  │
│  │  • getProductById(id)                                     │  │
│  │  • getProductsByCategory(category)                        │  │
│  │  • saveProduct(product)                                   │  │
│  │  • deleteProduct(id)                                      │  │
│  └────────────────────┬─────────────────────────────────────┘  │
│                       │                                         │
│                       │ uses                                    │
│                       ▼                                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           ProductRepository.java                          │  │
│  │  extends JpaRepository<Product, Long>                     │  │
│  │                                                           │  │
│  │  • findAll()                                              │  │
│  │  • findById(id)                                           │  │
│  │  • findByCategory(category)  ◄─── Custom Query           │  │
│  │  • save(product)                                          │  │
│  │  • deleteById(id)                                         │  │
│  └────────────────────┬─────────────────────────────────────┘  │
│                       │                                         │
│                       │ JPA/Hibernate                           │
│                       ▼                                         │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                 Product.java                              │  │
│  │  @Entity                                                  │  │
│  │  @Table(name = "products")                                │  │
│  │                                                           │  │
│  │  - id: Long                                               │  │
│  │  - name: String                                           │  │
│  │  - description: String                                    │  │
│  │  - price: Double                                          │  │
│  │  - imageUrl: String                                       │  │
│  │  - category: String                                       │  │
│  │  - artist: String                                         │  │
│  └────────────────────┬─────────────────────────────────────┘  │
│                       │                                         │
└───────────────────────┼─────────────────────────────────────────┘
                        │
                        │ JDBC
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                    MySQL DATABASE                               │
│                     localhost:3306                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Database: artbypravish                                         │
│  User: artapp / Password: artapp123                             │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    products table                         │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │  id            BIGINT (PK, AUTO_INCREMENT)                │  │
│  │  name          VARCHAR(255) NOT NULL                      │  │
│  │  description   VARCHAR(1000)                              │  │
│  │  price         DOUBLE NOT NULL                            │  │
│  │  image_url     VARCHAR(255)                               │  │
│  │  category      VARCHAR(255)                               │  │
│  │  artist        VARCHAR(255)                               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Sample Data: 8 artworks loaded from data.sql                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Examples

### 1. Fetching All Products (GET Request)

```
User opens Home page
        │
        ▼
Home.jsx calls productAPI.getAllProducts()
        │
        ▼
api.js sends: GET http://localhost:8080/api/products
        │
        ▼
ProductController.getAllProducts()
        │
        ▼
ProductService.getAllProducts()
        │
        ▼
ProductRepository.findAll()
        │
        ▼
MySQL: SELECT * FROM products
        │
        ▼
Returns List<Product> back through layers
        │
        ▼
Home.jsx displays products in UI
```

### 2. Creating a Product (POST Request)

```
Admin fills product form
        │
        ▼
Form submits: productAPI.createProduct(data)
        │
        ▼
api.js sends: POST http://localhost:8080/api/products
              Body: { name, description, price, ... }
        │
        ▼
ProductController.createProduct(@RequestBody product)
        │
        ▼
ProductService.saveProduct(product)
        │
        ▼
ProductRepository.save(product)
        │
        ▼
MySQL: INSERT INTO products VALUES (...)
        │
        ▼
Returns saved Product with generated ID
        │
        ▼
UI updates with new product
```

### 3. Filtering by Category (GET with Parameter)

```
User clicks "Oil Paintings" category
        │
        ▼
productAPI.getProductsByCategory("Oil Painting")
        │
        ▼
api.js sends: GET http://localhost:8080/api/products/category/Oil%20Painting
        │
        ▼
ProductController.getProductsByCategory("Oil Painting")
        │
        ▼
ProductService.getProductsByCategory("Oil Painting")
        │
        ▼
ProductRepository.findByCategory("Oil Painting")
        │
        ▼
MySQL: SELECT * FROM products WHERE category = 'Oil Painting'
        │
        ▼
Returns filtered List<Product>
        │
        ▼
UI displays only oil paintings
```

---

## Configuration Files

### Backend Configuration
```
application.properties (H2 - Development)
application-mysql.properties (MySQL - Production)
pom.xml (Dependencies)
```

### Database Setup
```
setup-database.sql (One-time DB creation)
data.sql (Sample data - auto-loaded)
```

### Frontend Configuration
```
api.js (API service layer)
Home.jsx (UI component)
```

---

## Technology Stack

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **HTTP Client:** Fetch API
- **Icons:** Lucide React
- **Styling:** Inline CSS (can be migrated to CSS modules)

### Backend
- **Framework:** Spring Boot 3.2.0
- **Language:** Java 17
- **ORM:** Hibernate (JPA)
- **Build Tool:** Maven
- **Database:** MySQL 8.x
- **Dev Database:** H2 (in-memory)

### Database
- **Production:** MySQL
- **Development:** H2 (in-memory)
- **Connection Pool:** HikariCP (default)

---

## Security Considerations

### Current Setup (Development)
- ✅ CORS enabled for localhost
- ⚠️ No authentication/authorization
- ⚠️ Database credentials in plain text
- ⚠️ No input validation
- ⚠️ No rate limiting

### Recommended for Production
- 🔒 Add Spring Security
- 🔒 Implement JWT authentication
- 🔒 Use environment variables for credentials
- 🔒 Add input validation (@Valid, @NotNull, etc.)
- 🔒 Implement rate limiting
- 🔒 Use HTTPS
- 🔒 Add SQL injection protection (already handled by JPA)
- 🔒 Implement CSRF protection

---

## Scaling Considerations

### Current Limitations
- Single server instance
- No caching
- No load balancing
- Direct database connection

### Future Improvements
- Add Redis for caching
- Implement connection pooling optimization
- Add database indexing
- Use CDN for images
- Implement pagination for large datasets
- Add database replication
- Use message queue for async operations

---

## Monitoring & Logging

### Current Setup
- Spring Boot Actuator (can be added)
- Console logging
- SQL query logging (enabled in dev)

### Recommended Additions
- Add Spring Boot Actuator
- Implement structured logging (Logback)
- Add application metrics
- Set up error tracking (Sentry, etc.)
- Add performance monitoring
- Database query performance tracking

---

## Development Workflow

### 1. Local Development
```bash
# Terminal 1: MySQL
brew services start mysql

# Terminal 2: Backend
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=mysql

# Terminal 3: Frontend
cd frontend
npm run dev
```

### 2. Testing
```bash
# Backend tests
cd backend
mvn test

# Frontend tests (if configured)
cd frontend
npm test
```

### 3. Building for Production
```bash
# Backend
cd backend
mvn clean package

# Frontend
cd frontend
npm run build
```

---

## API Documentation

Consider adding:
- Swagger/OpenAPI documentation
- Postman collection
- API versioning strategy

Example Swagger setup:
```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.0.0</version>
</dependency>
```

Then access: `http://localhost:8080/swagger-ui.html`

---

This architecture provides a solid foundation for your ArtByPravish application with room for growth and enhancement!
