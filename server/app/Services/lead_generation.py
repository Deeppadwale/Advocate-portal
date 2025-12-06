from ast import Load
import os
from pyparsing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.Models.lead_genration import LeadGeneration
from app.Schemas.lead_genration import LeadCreate, LeadUpdate
from fastapi import UploadFile

from app.utility.file_upload import save_upload_document,save_upload_paper_clip





# ----------------------------
# CREATE LEAD
# ----------------------------
async def create_lead(
    db: AsyncSession,
    lead_data: LeadCreate,
    fir_file: None,
    paper_clip_file: None,
):

    fir_path = None
    if fir_file:
        fir_path = await save_upload_document(fir_file)


    paper_clip_path = None
    if paper_clip_file:
        paper_clip_path = await save_upload_paper_clip(paper_clip_file)

  
    new_lead = LeadGeneration(
        doc_date=lead_data.doc_date,
        claim_type=lead_data.claim_type,
        victim=lead_data.victim,
        city_name=lead_data.city_name,
        accident_date=lead_data.accident_date,
        accident_place=lead_data.accident_place,
        accident_details=lead_data.accident_details,
        upload_FIR=fir_path,
        paper_clip=paper_clip_path,
        contact_name=lead_data.contact_name,
        mobile_no=lead_data.mobile_no,
        created_by=lead_data.created_by,
        company_code=lead_data.company_code,
        firm_code=lead_data.firm_code
    )

    db.add(new_lead) 
    await db.commit()
    await db.refresh(new_lead)

    return new_lead


# ----------------------------
# GET ALL LEADS
# ----------------------------
async def get_all_leads(db: AsyncSession):
    result = await db.execute(select(LeadGeneration))
    return result.scalars().all()


# ----------------------------
# GET LEAD BY ID
# ----------------------------
async def get_lead_by_id(db: AsyncSession, lead_id: int):
    result = await db.execute(select(LeadGeneration).where(LeadGeneration.lead_generationid == lead_id))
    return result.scalar_one_or_none()


# ----------------------------
# UPDATE LEAD
# ----------------------------
async def update_lead(db: AsyncSession, lead_id: int, update_data: LeadUpdate):
    lead = await get_lead_by_id(db, lead_id)
    if not lead:
        return None

    for key, value in update_data.dict(exclude_unset=True).items():
        setattr(lead, key, value)

    await db.commit()
    await db.refresh(lead)
    return lead


# ----------------------------
# DELETE LEAD
# ----------------------------
async def delete_lead(db: AsyncSession, lead_id: int):
    lead = await get_lead_by_id(db, lead_id)
    if not lead:
        return None

    await db.delete(lead)
    await db.commit()
    return lead
