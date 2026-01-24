#!/bin/bash

# ArtByPravish - Quick Setup Script
# This script helps you set up the MySQL database and start the application

echo "🎨 ArtByPravish - Database Setup Script"
echo "========================================"
echo ""

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL first:"
    echo "   brew install mysql"
    exit 1
fi

echo "✅ MySQL is installed"
echo ""

# Start MySQL service
echo "📦 Starting MySQL service..."
brew services start mysql
sleep 2

# Check if MySQL is running
if brew services list | grep mysql | grep started > /dev/null; then
    echo "✅ MySQL service is running"
else
    echo "⚠️  MySQL service might not be running. Trying to start manually..."
    mysql.server start
fi

echo ""
echo "🗄️  Setting up database..."
echo "You will be prompted for your MySQL root password"
echo ""

# Run the database setup script
mysql -u root -p < backend/setup-database.sql

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Database setup completed successfully!"
    echo ""
    echo "📝 Database Details:"
    echo "   Database Name: artbypravish"
    echo "   Username: artapp"
    echo "   Password: artapp123"
    echo ""
    echo "🚀 Next Steps:"
    echo "   1. Build the backend:  cd backend && mvn clean install"
    echo "   2. Run the backend:    mvn spring-boot:run"
    echo "   3. In another terminal, start frontend: cd frontend && npm run dev"
    echo ""
    echo "📚 For more details, see MYSQL_SETUP_GUIDE.md"
else
    echo ""
    echo "❌ Database setup failed. Please check the error messages above."
    echo "   You can manually run: mysql -u root -p < backend/setup-database.sql"
fi
