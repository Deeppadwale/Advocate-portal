from sqlalchemy import Column, Integer, String, DateTime, CHAR
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base


class FirmMaster(Base):
    __tablename__ = "FirmMaster"

    Firm_code = Column(Integer, primary_key=True, autoincrement=True)
    Firm_name = Column(String(50), nullable=False)
    Password  = Column(String(500), nullable=False)
    Firm_email = Column(String(100), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow) 
 # One-to-many relationship: one firm can have many companies
    companies = relationship("Company", back_populates="firm")
