# Backend API User Guide

## Overview

The Library Backend Service is a RESTful API that manages books, members, and lending operations for a neighborhood library. This guide explains how to use the API endpoints.

## Base URL

```
http://127.0.0.1:8000
```

## Interactive Documentation

Visit the auto-generated Swagger UI for interactive API testing:
```
http://127.0.0.1:8000/docs
```

---

## 📚 Books Management

### 1. List All Books

Get all books in the library.

**Request:**
```bash
GET /books/
```

**Example:**
```bash
curl http://127.0.0.1:8000/books/
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "9780743273565",
    "total_copies": 5,
    "available_copies": 3
  }
]
```

### 2. Get a Single Book

Retrieve details of a specific book by ID.

**Request:**
```bash
GET /books/{book_id}
```

**Example:**
```bash
curl http://127.0.0.1:8000/books/1
```

### 3. Add a New Book

Add a book to the library collection.

**Request:**
```bash
POST /books/
Content-Type: application/json
```

**Example:**
```bash
curl -X POST http://127.0.0.1:8000/books/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "1984",
    "author": "George Orwell",
    "isbn": "9780451524935",
    "total_copies": 3,
    "available_copies": 3
  }'
```

**Response:**
```json
{
  "id": 6,
  "title": "1984",
  "author": "George Orwell",
  "isbn": "9780451524935",
  "total_copies": 3,
  "available_copies": 3
}
```

### 4. Update a Book

Modify book details (partial update supported).

**Request:**
```bash
PATCH /books/{book_id}
Content-Type: application/json
```

**Example:**
```bash
curl -X PATCH http://127.0.0.1:8000/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "total_copies": 6,
    "available_copies": 4
  }'
```

---

## 👥 Members Management

### 1. List All Members

Get all registered library members.

**Request:**
```bash
GET /members/
```

**Example:**
```bash
curl http://127.0.0.1:8000/members/
```

**Response:**
```json
[
  {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "phone": "555-0101",
    "join_date": "2023-01-15"
  }
]
```

### 2. Get a Single Member

Retrieve a specific member's details.

**Request:**
```bash
GET /members/{member_id}
```

**Example:**
```bash
curl http://127.0.0.1:8000/members/1
```

### 3. Register a New Member

Add a new library member.

**Request:**
```bash
POST /members/
Content-Type: application/json
```

**Example:**
```bash
curl -X POST http://127.0.0.1:8000/members/ \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Jane",
    "last_name": "Smith",
    "email": "jane.smith@example.com",
    "phone": "555-0102"
  }'
```

### 4. Update Member Information

Modify member details.

**Request:**
```bash
PATCH /members/{member_id}
Content-Type: application/json
```

**Example:**
```bash
curl -X PATCH http://127.0.0.1:8000/members/1 \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "555-9999"
  }'
```

---

## 📖 Lending Operations

### 1. Borrow a Book

Process a book borrowing request.

**Request:**
```bash
POST /lending/borrow
Content-Type: application/json
```

**Example:**
```bash
curl -X POST http://127.0.0.1:8000/lending/borrow \
  -H "Content-Type: application/json" \
  -d '{
    "book_id": 1,
    "member_id": 1
  }'
```

**Success Response:**
```json
{
  "id": 1,
  "book_id": 1,
  "member_id": 1,
  "borrow_date": "2024-02-12T10:30:00",
  "return_date": null,
  "status": "BORROWED"
}
```

**Error Responses:**
```json
// Book not available
{"detail": "Book is not available"}

// Book not found
{"detail": "Book not found"}

// Member not found
{"detail": "Member not found"}
```

### 2. Return a Book

Process a book return.

**Request:**
```bash
POST /lending/return/{record_id}
```

**Example:**
```bash
curl -X POST http://127.0.0.1:8000/lending/return/1
```

**Response:**
```json
{
  "id": 1,
  "book_id": 1,
  "member_id": 1,
  "borrow_date": "2024-02-12T10:30:00",
  "return_date": "2024-02-15T14:20:00",
  "status": "RETURNED"
}
```

### 3. List Borrow Records

View all borrowing records with optional filtering.

**Request:**
```bash
GET /lending/?member_id={id}&status={status}
```

**Examples:**
```bash
# All records
curl http://127.0.0.1:8000/lending/

# Filter by member
curl http://127.0.0.1:8000/lending/?member_id=1

# Filter by status
curl http://127.0.0.1:8000/lending/?status=BORROWED

# Combine filters
curl http://127.0.0.1:8000/lending/?member_id=1&status=BORROWED
```

---

## Common Use Cases

### Check Book Availability

```bash
# 1. Get book details
curl http://127.0.0.1:8000/books/1

# 2. Check available_copies field
# If > 0, book is available for borrowing
```

### View Member's Borrowed Books

```bash
# Get all current loans for member ID 1
curl http://127.0.0.1:8000/lending/?member_id=1&status=BORROWED
```

### Process Complete Borrow-Return Cycle

```bash
# 1. Borrow
curl -X POST http://127.0.0.1:8000/lending/borrow \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1, "member_id": 1}'
# Returns: {"id": 5, ...}

# 2. Return (use the id from step 1)
curl -X POST http://127.0.0.1:8000/lending/return/5
```

---

## Error Handling

All errors follow this format:

```json
{
  "detail": "Error message description"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `404` - Resource not found
- `400` - Bad request (e.g., book not available)
- `422` - Validation error (invalid data format)

---

## Rate Limiting & Concurrency

The `/lending/borrow` endpoint uses database-level locking to prevent race conditions. If multiple users try to borrow the last copy simultaneously, only one will succeed.

## Support

For technical issues, check the server logs or API documentation at `/docs`.
