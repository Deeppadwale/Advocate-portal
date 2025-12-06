from datetime import date, datetime
from pydantic import BaseModel
from typing import Optional


class LeadBase(BaseModel):
    # Primary Lead Details
    doc_date: Optional[date] = None
    claim_type: str                     # CHAR(1)
    victim: str
    city_name: str
    accident_date: date
    accident_place: str
    accident_details: str

    upload_FIR: Optional[str] = None
    FIR_No: Optional[str] = None
    current_remark: Optional[str] = None

    # Other details
    police_station: Optional[str] = None
    police_station_contact: Optional[str] = None
    police_person: Optional[str] = None
    police_person_contact: Optional[str] = None

    hospital_name: Optional[str] = None
    remark: Optional[str] = None

    # Paper clip
    paper_clip: Optional[str] = None
    paper_heading: Optional[str] = None

    # Contact person info
    contact_name: str
    mobile_no: str
    contact_info: Optional[str] = None

    # Audit fields
    created_by: str
    modified_by: Optional[str] = None

    company_code: int
    firm_code: int


class LeadCreate(LeadBase):
    """Fields required for creating a lead"""
    pass


class LeadUpdate(LeadBase):
    """Fields allowed when updating a lead"""
    pass


class LeadResponse(LeadBase):
    """Response model"""
    lead_generationid: int

    class Config:
        orm_mode = True
