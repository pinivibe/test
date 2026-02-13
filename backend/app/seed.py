from datetime import datetime, timedelta

from .auth import hash_password
from .database import SessionLocal
from .models import AdminUser, Customer, Invoice


def run_seed():
    db = SessionLocal()
    try:
        if not db.query(AdminUser).filter(AdminUser.username == "admin").first():
            db.add(AdminUser(username="admin", password_hash=hash_password("admin123")))

        if db.query(Customer).count() == 0:
            customer_1 = Customer(name="Acme Corp", email="billing@acme.example", phone="+1-555-1000")
            customer_2 = Customer(name="Globex LLC", email="accounts@globex.example", phone="+1-555-2000")
            db.add_all([customer_1, customer_2])
            db.flush()

            db.add_all(
                [
                    Invoice(
                        customer_id=customer_1.id,
                        amount=1299.99,
                        status="sent",
                        description="Monthly retainer",
                        due_date=datetime.utcnow() + timedelta(days=14),
                    ),
                    Invoice(
                        customer_id=customer_2.id,
                        amount=499.0,
                        status="draft",
                        description="Project kickoff",
                        due_date=datetime.utcnow() + timedelta(days=30),
                    ),
                ]
            )

        db.commit()
    finally:
        db.close()


if __name__ == "__main__":
    run_seed()
