from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from datetime import date, datetime

from app.Services.lead_generation import create_lead, get_all_leads, get_lead_by_id, update_lead, delete_lead
from app.Schemas.lead_genration import LeadResponse, LeadUpdate, LeadCreate
from app.Models.database import get_db

router = APIRouter(
    prefix="/leads",
    tags=["Leads"]
)


# ----------------------------
# CREATE LEAD
# ----------------------------
@router.post("/", response_model=LeadResponse)
async def create_lead_endpoint(
    doc_date: str = Form(...),
    claim_type: str = Form(...),
    victim: str = Form(...),
    city_name: str = Form(...),
    accident_date: str = Form(...),
    accident_place: str = Form(...),
    accident_details: str = Form(...),
    contact_name: str = Form(...),
    mobile_no: str = Form(...),
    created_by: str = Form(...),
    company_code: int = Form(...),
    firm_code: int = Form(...),

    FIR_file: Optional[UploadFile] = File(None),
    paper_clip_file: Optional[UploadFile] = File(None),

    db: AsyncSession = Depends(get_db)
):
    """
    Create new lead with optional FIR file & paper clip file.
    """

    # Build pydantic model
    lead_data = LeadCreate(
        doc_date=doc_date,
        claim_type=claim_type,
        victim=victim,
        city_name=city_name,
        accident_date=accident_date,
        accident_place=accident_place,
        accident_details=accident_details,
        contact_name=contact_name,
        mobile_no=mobile_no,
        created_by=created_by,
        company_code=company_code,
        firm_code=firm_code,
    )

    # Call service
    new_lead = await create_lead(
        db=db,
        lead_data=lead_data,
        fir_file=FIR_file,
        paper_clip_file=paper_clip_file
    )

    return new_lead



# ----------------------------
# GET ALL LEADS
# ----------------------------
@router.get("/", response_model=List[LeadResponse])
async def get_leads(db: AsyncSession = Depends(get_db)):
    leads = await get_all_leads(db)
    return leads


# ----------------------------
# GET LEAD BY ID
# ----------------------------
@router.get("/{lead_id}", response_model=LeadResponse)
async def get_lead(lead_id: int, db: AsyncSession = Depends(get_db)):
    lead = await get_lead_by_id(db, lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead


# ----------------------------
# UPDATE LEAD
# ----------------------------
@router.put("/{lead_id}", response_model=LeadResponse)
async def update_lead_endpoint(lead_id: int, update_data: LeadUpdate, db: AsyncSession = Depends(get_db)):
    lead = await update_lead(db, lead_id, update_data)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead


# ----------------------------
# DELETE LEAD
# ----------------------------
@router.delete("/{lead_id}", response_model=LeadResponse)
async def delete_lead_endpoint(lead_id: int, db: AsyncSession = Depends(get_db)):
    lead = await delete_lead(db, lead_id)
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead
