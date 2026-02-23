# Native Setup Guide (Run Without Docker)

This guide provides step-by-step instructions to run the entire application (Database, Backend, Frontend) natively on your macOS machine using the Fish shell.

## 1. Prerequisites

Ensure you have the following installed:

-   **Homebrew**: The missing package manager for macOS.
-   **Fish Shell**: Your preferred shell.
-   **Python 3.8+**
-   **Node.js 18+**
-   **PostgreSQL**: (If not using Docker) `brew install postgresql`

## 2. PostgreSQL Setup (Native)

Since we are not using Docker, we need to install and configure PostgreSQL locally.

### Install PostgreSQL
```fish
brew install postgresql@15
```

### Start PostgreSQL Service
Start the service and ensure it runs on startup:
```fish
brew services start postgresql@15
```

### Create Database and User
We need to create a database and user that matches our application configuration (`app/database.py`), or update the configuration. The easiest path is to create a matching user.

1.  **Enter the Postgres Console:**
    ```fish
    psql postgres
    ```

2.  **Run the following SQL commands:**
    ```sql
    -- Create the user with password 'password'
    CREATE USER "user" WITH PASSWORD 'password';

    -- Create the database
    CREATE DATABASE library_db;

    -- Grant privileges
    GRANT ALL PRIVILEGES ON DATABASE library_db TO "user";
    
    -- Connect to the database and grant schema privileges (important for newer Postgres versions)
    \c library_db
    GRANT ALL ON SCHEMA public TO "user";
    ```

3.  **Exit psql:**
    Type `\q` and press Enter.

> **Note:** If you prefer to use your existing local database user, you can override the connection string:
> `set -x DATABASE_URL "postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/library_db"`

## 3. Backend Setup

### Navigate to Directory
```fish
cd library-backend
```

### Create Virtual Environment
```fish
python3 -m venv venv
source venv/bin/activate.fish
```

### Install Dependencies
```fish
pip install -r requirements.txt
```

### Run Migrations
Initialize the database schema:
```fish
alembic upgrade head
```

### Seed the Database
Populate with initial data:
```fish
python seed.py
```

### Start the Backend Server
```fish
uvicorn app.main:app --reload
```
The API will be available at `http://127.0.0.1:8000`.

## 4. Frontend Setup

### Navigate to Directory
Open a new terminal tab and navigate to the frontend:
```fish
cd library-backend/library-frontend
```

### Install Dependencies
```fish
npm install
```

### Start the Frontend Server
```fish
npm run dev
```
The application will be available at `http://localhost:3000`.

## Troubleshooting

-   **Port Conflicts:** Ensure port `5432` (Postgres), `8000` (FastAPI), and `3000` (Next.js) are free.
-   **Database Connection:** If `alembic` or `uvicorn` fails to connect, check your `DATABASE_URL` environment variable or the local Postgres user credentials.
