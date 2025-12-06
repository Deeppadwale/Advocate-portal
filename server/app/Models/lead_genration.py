from sqlalchemy import Column, Integer, String, Date, CHAR
from datetime import date
from .database import Base


class LeadGeneration(Base):
    __tablename__ = "lead_generation"

    # Primary Lead Details
    lead_generationid = Column(Integer, primary_key=True, autoincrement=True)
    doc_date = Column(Date, nullable=False)  # <-- Updated to Date
    claim_type = Column(CHAR(1), nullable=False)  # Injury, Death, Damage
    victim = Column(String(50), nullable=False)
    city_name = Column(String(50), nullable=False)
    accident_date = Column(Date, nullable=False)
    accident_place = Column(String(100), nullable=False)
    accident_details = Column(String(200), nullable=False)
    upload_FIR = Column(String(500), nullable=True)
    FIR_No = Column(String(100), nullable=True)
    current_remark = Column(String(200), nullable=True)

    # Other Details
    police_station = Column(String(100), nullable=True)
    police_station_contact = Column(String(50), nullable=True)
    police_person = Column(String(100), nullable=True)
    police_person_contact = Column(String(50), nullable=True)
    hospital_name = Column(String(100), nullable=True)
    remark = Column(String(200), nullable=True)
    paper_clip = Column(String(500), nullable=True)
    paper_heading = Column(String(200), nullable=True)

    # Contact Person Info
    contact_name = Column(String(50), nullable=False)
    mobile_no = Column(String(15), nullable=False)
    contact_info = Column(String(200), nullable=True)

    # Audit Fields
    created_by = Column(String(50), nullable=False)
    modified_by = Column(String(50), nullable=True)

    # Company/Firm codes
    company_code = Column(Integer, nullable=False)
    firm_code = Column(Integer, nullable=False)
