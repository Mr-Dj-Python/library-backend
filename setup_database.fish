#!/usr/bin/env fish

# Database Setup Script for Fish Shell
# Runs the SQL setup script to create database and user

echo "Setting up PostgreSQL database for Library Management System..."
echo ""

# Check if PostgreSQL is running
if not psql postgres -c "SELECT 1" > /dev/null 2>&1
    echo "Error: PostgreSQL is not running or not accessible"
    echo "Please start PostgreSQL first:"
    echo "  brew services start postgresql@15"
    exit 1
end

# Run the SQL setup script
echo "Creating database and user..."
psql postgres -f setup_database.sql

# Check if successful
if test $status -eq 0
    echo ""
    echo "✅ Database setup completed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Run migrations: alembic upgrade head"
    echo "2. Seed database: python seed.py"
    echo "3. Start server: uvicorn app.main:app --reload"
else
    echo ""
    echo "❌ Database setup failed. Please check the error messages above."
    exit 1
end
