# Neighborhood Library Service

A full-stack library management system with a FastAPI backend and Next.js frontend.

## Prerequisites

-   Python 3.8+
-   Node.js 18+
-   PostgreSQL (or configured to use SQLite)

> **Note:** For a detailed guide on running everything natively (without Docker), see [NATIVE_SETUP.md](NATIVE_SETUP.md).

## Backend Setup (FastAPI)

1.  **Navigate to backend directory:**
    ```fish
    cd library-backend
    ```

2.  **Start Database (Docker):**
    ```fish
    docker-compose up -d
    ```
    
    **OR Setup Local PostgreSQL (without Docker):**
    ```fish
    # Using the automated setup script
    ./setup_database.fish
    
    # OR manually run the SQL script
    psql postgres -f setup_database.sql
    ```
    
    > **Note:** The database setup creates user `user` with password `password` and database `library_db`.

3.  **Create and Activate Virtual Environment (Fish Shell):**
    ```fish
    python3 -m venv venv
    source venv/bin/activate.fish
    ```

4.  **Install Dependencies:**
    ```fish
    pip install -r requirements.txt
    ```

5.  **Run Migrations:**
    ```fish
    alembic upgrade head
    ```

6.  **Seed the Database:**
    ```fish
    python seed.py
    ```

7.  **Run the Server:**
    ```fish
    uvicorn app.main:app --reload
    ```
    API Docs available at: `http://127.0.0.1:8000/docs`

## Frontend Setup (Next.js)

1.  **Navigate to frontend directory:**
    ```fish
    cd library-frontend
    ```

2.  **Install Dependencies:**
    ```fish
    npm install
    ```

3.  **Run Development Server:**
    ```fish
    npm run dev
    ```
    Access the UI at: `http://localhost:3000`

## Features

-   **Books Management**: Add and list books.
-   **Members Management**: Register and list members.
-   **Lending**: Borrow books (checks availability) and return books.
-   **Database**: Uses SQLAlchemy for ORM and Pydantic for Validation.
-   **Automated Setup**: Includes `setup_database.sql` and `setup_database.fish` for easy database initialization.

## Additional Documentation

- **[NATIVE_SETUP.md](NATIVE_SETUP.md)** - Complete guide for running without Docker
- **[MIGRATIONS_GUIDE.md](MIGRATIONS_GUIDE.md)** - Database migration management
- **[CONNECTION_POOL_GUIDE.md](CONNECTION_POOL_GUIDE.md)** - Database connection pooling configuration
- **[BACKEND_USER_GUIDE.md](BACKEND_USER_GUIDE.md)** - API usage and endpoints
- **[FRONTEND_USER_GUIDE.md](FRONTEND_USER_GUIDE.md)** - Web interface guide