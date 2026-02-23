-- Database Setup Script for Library Management System
-- This script creates the database and user required for the application

-- Create the user if it doesn't exist
DO
$$
BEGIN
   IF NOT EXISTS (
      SELECT FROM pg_catalog.pg_roles WHERE rolname = 'user'
   ) THEN
      CREATE USER "user" WITH PASSWORD 'password';
   END IF;
END
$$;

-- Create the database if it doesn't exist
SELECT 'CREATE DATABASE library_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'library_db')\gexec

-- Grant privileges on the database
GRANT ALL PRIVILEGES ON DATABASE library_db TO "user";

-- Connect to library_db to grant schema privileges
\c library_db

-- Grant schema privileges (important for newer PostgreSQL versions)
GRANT ALL ON SCHEMA public TO "user";
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO "user";
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO "user";

-- Display confirmation
\echo 'Database setup completed successfully!'
\echo 'Database: library_db'
\echo 'User: user'
\echo 'Password: password'
