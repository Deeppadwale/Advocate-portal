# from sqlalchemy import Column, Integer, String, Date, CHAR
# from datetime import datetime
# from .database import Base


# class Contact(Base):
#     __tablename__ = "contact"

#     contact_id = Column(Integer, primary_key=True, autoincrement=True)
#     name = Column(String(50), nullable=False)
#     city = Column(String(50), nullable=False)
#     number = Column(CHAR(15), nullable=False)
#     address = Column(String(100), nullable=False)
#     category = Column(String(50), nullable=False)
#     designation = Column(String(50), nullable=False)
#     remark = Column(String(200), nullable=True)
#     other_details = Column(String(200), nullable=True)
#     email = Column(String(100), nullable=False)
#     reference = Column(String(100), nullable=True)
#     reference_name = Column(String(100), nullable=True)
#     reference_remark = Column(String(200), nullable=True)
#     special_date = Column(Date, nullable=True)
#     date_remark = Column(String(200), nullable=True)



from sqlalchemy import Column, Integer, String, Date, CHAR, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base


class Contact(Base):
    __tablename__ = "contact"

    contact_id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(50), nullable=False)
    city = Column(String(50), nullable=False)
    number = Column(CHAR(15), nullable=False)
    address = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False)
    designation = Column(String(50), nullable=False)
    remark = Column(String(200), nullable=True)
    other_details = Column(String(200), nullable=True)
    email = Column(String(100), nullable=False)

    # Optional relationship to access details easily
    details = relationship(
        "ContactDetails",
        back_populates="contact",
        lazy="selectin"   # ← use selectin for async eager loading
    )


class ContactDetails(Base):
    __tablename__ = "contactdetails"  # Fixed __tablename__ typo

    contactdetail_id = Column(Integer, primary_key=True, autoincrement=True)
    contact_id = Column(Integer, ForeignKey("contact.contact_id"), nullable=False)
    reference = Column(String(100), nullable=True)
    reference_name = Column(String(100), nullable=True)
    reference_remark = Column(String(200), nullable=True)
    special_date = Column(Date, nullable=True)
    date_remark = Column(String(200), nullable=True)

    # Relationship back to Contact
    contact = relationship("Contact", back_populates="details")
