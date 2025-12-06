from sqlalchemy import Column, Integer, String, CHAR, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Company(Base):
    __tablename__ = "Company"

    Company_code = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Firm_code = Column(Integer, ForeignKey("FirmMaster.Firm_code"), nullable=False)
    Company_name = Column(String(100), nullable=False)
    Address_name = Column(String(200), nullable=False)
    City_name = Column(String(50), nullable=False)
    State_name = Column(String(50), nullable=False)
    PIN = Column(CHAR(10), nullable=False)
    Phone_number = Column(CHAR(15), nullable=False)
    Email_id = Column(String(100), nullable=False)
    Created_BY = Column(String(50), nullable=False)
    Modified_BY = Column(String(50), nullable=True)
    pan_number = Column(CHAR(10), nullable=False)
    gst_number = Column(CHAR(15), nullable=False)
    cst_number = Column(CHAR(15), nullable=False)
    logo = Column(String(200), nullable=True)
    Signature = Column(String(200), nullable=True)
    logoFileName = Column(String(100), nullable=True)
    SignatureFileName = Column(String(100), nullable=True)

    firm = relationship("FirmMaster", back_populates="companies")

       # Relationship back to groups
    groups = relationship("Group_Master", back_populates="company")
