from app.database import SessionLocal, engine
from app.models import Base, Book, Member
from datetime import date

# Create tables if they don't exist
Base.metadata.create_all(bind=engine)

def seed_data():
    db = SessionLocal()
    try:
        # Check if data already exists
        if db.query(Book).first():
            print("Data already exists. Skipping seed.")
            return

        print("Seeding data...")

        # Add Books
        books = [
            Book(title="The Great Gatsby", author="F. Scott Fitzgerald", isbn="9780743273565", total_copies=5, available_copies=5),
            Book(title="1984", author="George Orwell", isbn="9780451524935", total_copies=3, available_copies=3),
            Book(title="To Kill a Mockingbird", author="Harper Lee", isbn="9780061120084", total_copies=4, available_copies=4),
            Book(title="Pride and Prejudice", author="Jane Austen", isbn="9780141439518", total_copies=2, available_copies=2),
            Book(title="The Catcher in the Rye", author="J.D. Salinger", isbn="9780316769488", total_copies=3, available_copies=3),
        ]
        db.add_all(books)

        # Add Members
        members = [
            Member(first_name="John", last_name="Doe", email="john.doe@example.com", phone="555-0101", join_date=date(2023, 1, 15)),
            Member(first_name="Jane", last_name="Smith", email="jane.smith@example.com", phone="555-0102", join_date=date(2023, 2, 20)),
            Member(first_name="Alice", last_name="Johnson", email="alice.j@example.com", phone="555-0103", join_date=date(2023, 3, 10)),
        ]
        db.add_all(members)

        db.commit()
        print("Seeding complete!")

    except Exception as e:
        print(f"Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
