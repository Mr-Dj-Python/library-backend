# Race Condition Protection - Borrow Endpoint

## Problem Solved

When multiple users try to borrow the last available copy of a book simultaneously, without proper locking, both requests could succeed, resulting in negative `available_copies`.

## Solution Implemented

Added **database-level row locking** using SQLAlchemy's `.with_for_update()` method in the `/lending/borrow` endpoint.

### Code Change

```python
# BEFORE (Race Condition Possible)
book = db.query(Book).filter(Book.id == borrow_request.book_id).first()

# AFTER (Race Condition Protected)
book = db.query(Book).filter(Book.id == borrow_request.book_id).with_for_update().first()
```

## How It Works

1. **Request 1** arrives and executes `SELECT ... FOR UPDATE` → locks the book row
2. **Request 2** arrives while Request 1 is processing → **waits** at the database level
3. **Request 1** checks availability (1 copy), decrements to 0, commits → releases lock
4. **Request 2** now acquires the lock, checks availability (0 copies), **returns error**

## Testing the Protection

### Test Scenario

```fish
# Get a book with only 1 available copy
curl http://127.0.0.1:8000/books/ | grep -A5 "available_copies.*1"

# Send 2 concurrent requests (use book_id and member_id from your data)
# Terminal 1:
curl -X POST http://127.0.0.1:8000/lending/borrow \
  -H "Content-Type: application/json" \
  -d '{"book_id":1,"member_id":1}' &

# Terminal 2 (immediately after):
curl -X POST http://127.0.0.1:8000/lending/borrow \
  -H "Content-Type: application/json" \
  -d '{"book_id":1,"member_id":2}' &

# Expected Result:
# - One request succeeds: Returns borrow record
# - One request fails: {"detail":"Book is not available"}
```

## Technical Details

- **Lock Type**: `FOR UPDATE` (pessimistic lock)
- **Scope**: Row-level lock on the specific book
- **Duration**: Held until transaction commits/rollbacks
- **Behavior**: Other transactions wait (blocking)

## Benefits

✅ **Prevents overbooking** - No negative inventory  
✅ **Data integrity** - Database enforces constraints  
✅ **ACID compliant** - Atomic operations guaranteed  
✅ **Simple to implement** - One-line change

## Alternative Approaches (Not Used)

1. **Optimistic Locking** - Use version numbers, retry on conflict
2. **Application-level locks** - Less reliable, harder to scale
3. **Database constraints** - `CHECK (available_copies >= 0)` - Prevents but doesn't guide user

The `with_for_update()` approach is the most robust for this use case.
