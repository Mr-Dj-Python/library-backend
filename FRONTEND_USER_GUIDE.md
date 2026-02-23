# Frontend UI User Guide

## Overview

The Library Management Web Application provides an intuitive interface to manage books, members, and lending operations for your neighborhood library.

## Accessing the Application

**URL:** `http://localhost:3000`

Make sure both the backend and frontend servers are running:
- Backend: `http://127.0.0.1:8000`
- Frontend: `http://localhost:3000`

---

## 🏠 Home Page

The home page provides navigation to all main features:

- **Books** - Manage library book collection
- **Members** - Manage library members
- **Lending** - Handle book borrowing and returns

---

## 📚 Books Management

**Access:** Click "Books" from the navigation menu

### Viewing Books

The Books page displays all books in a table with:
- **ID** - Unique book identifier
- **Title** - Book title
- **Author** - Book author
- **ISBN** - International Standard Book Number
- **Total Copies** - Total books owned
- **Available** - Copies currently available for borrowing

### Adding a New Book

1. Locate the "Add New Book" form at the top of the page
2. Fill in the required fields:
   - **Title** (required)
   - **Author** (required)
   - **ISBN** (optional)
   - **Total Copies** (required, default: 1)
   - **Available Copies** (required, default: 1)
3. Click the **Add Book** button
4. The book will appear in the table below

**Tips:**
- Available copies should never exceed total copies
- ISBN format: Use the 13-digit format (e.g., 9780743273565)
- If you don't have an ISBN, leave it blank

### Understanding Book Availability

- **Available Copies** shows how many copies can be borrowed
- When someone borrows a book, available copies decreases by 1
- When a book is returned, available copies increases by 1
- If available copies = 0, the book cannot be borrowed

---

## 👥 Members Management

**Access:** Click "Members" from the navigation menu

### Viewing Members

The Members page displays all registered members:
- **ID** - Member number
- **Name** - First and last name
- **Email** - Contact email
- **Phone** - Phone number
- **Join Date** - Registration date

### Registering a New Member

1. Find the "Add New Member" form at the top
2. Fill in the details:
   - **First Name** (required)
   - **Last Name** (required)
   - **Email** (required, must be valid email format)
   - **Phone** (optional)
3. Click **Add Member**
4. The member appears in the table

**Important:**
- Email addresses must be unique
- Email format will be validated automatically
- Phone number is optional but recommended

---

## 📖 Lending Operations

**Access:** Click "Lending" from the navigation menu

### Borrowing a Book

1. Locate the "Borrow a Book" form
2. Select a **Book** from the dropdown menu
   - Only shows books with available copies
   - Displays: "Title by Author (X available)"
3. Select a **Member** from the dropdown
   - Shows all registered members
   - Format: "FirstName LastName"
4. Click **Borrow Book**

**Success Indicators:**
- Confirmation message appears
- Book's available copies decreases by 1
- New record appears in the lending table

**Common Errors:**
- "Book is not available" - All copies are currently borrowed
- "Book not found" - Invalid book selection
- "Member not found" - Invalid member selection

### Returning a Book

1. Find the borrowed book in the "Current Loans" table
2. Look for books with **Status: BORROWED**
3. Click the **Return** button next to the record
4. The status changes to **RETURNED**
5. Book's available copies increases by 1

### Viewing Lending History

The lending page shows all borrow records:

**Columns:**
- **ID** - Transaction number
- **Book** - Book title
- **Member** - Member name
- **Borrowed On** - Date/time borrowed
- **Returned On** - Date/time returned (blank if not returned)
- **Status** - BORROWED or RETURNED
- **Action** - Return button (only for borrowed books)

**Filtering:**
- Currently borrowed books show the Return button
- Returned books show completion date
- All historical records are preserved

---

## Common Tasks

### Check if a Book is Available

1. Go to the **Books** page
2. Look at the "Available" column
3. If the number is > 0, the book can be borrowed

### Find Who Borrowed a Book

1. Go to the **Lending** page
2. Look for the book title in the table
3. Check records with **Status: BORROWED**
4. The "Member" column shows who has it

### View a Member's Current Loans

1. Go to the **Lending** page
2. Scan the table for the member's name
3. Look for entries with **Status: BORROWED**

### Complete Borrow-Return Cycle

**Borrowing:**
1. Go to Lending → Use "Borrow a Book" form
2. Select book and member
3. Click "Borrow Book"
4. Note the transaction ID

**Returning:**
1. Stay on Lending page or return to it later
2. Find the transaction in the table
3. Click the "Return" button
4. Confirm the status changes to "RETURNED"

---

## Tips & Best Practices

### For Librarians

- **Add books first** before registering members
- **Keep ISBN accurate** for inventory management
- **Verify available copies** match physical inventory regularly
- **Check returned books** before clicking Return button
- **Review lending history** periodically for insights

### Data Entry Tips

- Use copy-paste for ISBN numbers to avoid errors
- Double-check email addresses before adding members
- For phone numbers, use a consistent format (e.g., 555-0101)
- Book titles should match the official title exactly

### Troubleshooting

**Problem:** Can't borrow a book that shows available copies

- **Solution:** Refresh the page (F5) - another user may have just borrowed it

**Problem:** Added a book but it doesn't appear

- **Solution:** Check the form for validation errors, ensure all required fields are filled

**Problem:** Can't find a member in the dropdown

- **Solution:** Check Members page - they may need to be registered first

**Problem:** Return button doesn't work

- **Solution:** Ensure the book status is "BORROWED", not "RETURNED"

---

## Browser Compatibility

This application works best on:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)

**Recommended Screen Resolution:** 1280x720 or higher

---

## Getting Help

1. **Check the data** - Verify books and members exist before borrowing
2. **Refresh the page** - Resolves most sync issues
3. **Check browser console** - For technical error messages (F12)
4. **Contact system administrator** - For persistent issues

---

## Keyboard Shortcuts

- **Tab** - Navigate between form fields
- **Enter** - Submit forms
- **F5** - Refresh page/data
- **Ctrl/Cmd + Click** (on links) - Open in new tab

---

## Data Privacy

- All member data is stored securely
- Email addresses are unique and validated
- No data is shared with third parties
- Historical lending records are maintained for library operations

---

## Feature Roadmap (Coming Soon)

- Search and filter capabilities
- Due date tracking
- Late fee calculation
- Book reservation system
- Member borrowing limits
- Export reports (PDF/CSV)
