from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class Group_Master(Base):
    __tablename__ = "Group_Master"

    Group_code = Column(Integer, primary_key=True, autoincrement=True)
    Group_name = Column(String(50),   nullable=False)
    Company_code = Column(Integer, ForeignKey("Company.Company_code"), nullable=False)  # FK to Company
    year_code = Column(String(100),   nullable=False)
    created_by = Column(String(100),  nullable=False)
    modified_by = Column(String(100), nullable=False)

    # Relationship to access the company directly
    company = relationship("Company", back_populates="groups")