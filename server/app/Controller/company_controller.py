from select import select
from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy import func
from sqlalchemy.ext.asyncio import AsyncSession
from app.Models.database import get_db
from app.Schemas.company_schema import CompanyCreate, CompanyResponse, CompanyUpdate
from app.Services.company_service import (
    create_company, get_companies, get_companies_by_firm_code, get_company_by_code, get_event_super, get_max_Company_code,  get_next_company_code,
    update_company, delete_company, UPLOAD_LOGO_DIR, UPLOAD_SIGNATURE_DIR
)
import os

from app.Models.Company import Company

router = APIRouter(prefix="/companies", tags=["Company"])

@router.post("/", response_model=dict)
async def create_company_api(
    Firm_code: int = Form(...),
    Company_name: str = Form(...),
    Address_name: str = Form(...),
    City_name: str = Form(...),
    State_name: str = Form(...),
    PIN: str = Form(...),
    Phone_number: str = Form(...),
    Email_id: str = Form(...),
    Created_BY: str = Form(...),
    pan_number: str = Form(...),
    gst_number: str = Form(...),
    cst_number: str = Form(...),
    Modified_BY: str = Form(None),
    logo: UploadFile | None = File(None),
    Signature: UploadFile | None = File(None),
    db: AsyncSession = Depends(get_db)
):
    logo_path = None
    signature_path = None

    if logo:
        logo_path = os.path.join(UPLOAD_LOGO_DIR, logo.filename)
        with open(logo_path, "wb") as f:
            f.write(await logo.read())

    if Signature:
        signature_path = os.path.join(UPLOAD_SIGNATURE_DIR, Signature.filename)
        with open(signature_path, "wb") as f:
            f.write(await Signature.read())

    company_data = CompanyCreate(
        Firm_code=Firm_code,
        Company_name=Company_name,
        Address_name=Address_name,
        City_name=City_name,
        State_name=State_name,
        PIN=PIN,
        Phone_number=Phone_number,
        Email_id=Email_id,
        Created_BY=Created_BY,
        Modified_BY=Modified_BY,
        pan_number=pan_number,
        gst_number=gst_number,
        cst_number=cst_number,
        logo=logo_path,
        Signature=signature_path,
        logoFileName=logo.filename if logo else None,
        SignatureFileName=Signature.filename if Signature else None
    )

    company = await create_company(db, company_data)
    return {"message": "Company created successfully", "data": company.Company_code}


@router.get("/", response_model=list[CompanyResponse])
async def get_all_companies(db: AsyncSession = Depends(get_db)):
    companies = await get_companies(db)
    return companies


@router.put("/{company_id}", response_model=dict)
async def update_company_api(
    company_id: int,
    Company_name: str = Form(None),
    Address_name: str = Form(None),
    City_name: str = Form(None),
    State_name: str = Form(None),
    PIN: str = Form(None),
    Phone_number: str = Form(None),
    Email_id: str = Form(None),
    Modified_BY: str = Form(None),
    pan_number: str = Form(None),
    gst_number: str = Form(None),
    cst_number: str = Form(None),
    logo: UploadFile | None = File(None),
    Signature: UploadFile | None = File(None),
    db: AsyncSession = Depends(get_db)
):
    update_data = CompanyUpdate(
        Company_name=Company_name,
        Address_name=Address_name,
        City_name=City_name,
        State_name=State_name,
        PIN=PIN,
        Phone_number=Phone_number,
        Email_id=Email_id,
        Modified_BY=Modified_BY,
        pan_number=pan_number,
        gst_number=gst_number,
        cst_number=cst_number
    )

    if logo:
        logo_path = os.path.join(UPLOAD_LOGO_DIR, logo.filename)
        with open(logo_path, "wb") as f:
            f.write(await logo.read())
        update_data.logo = logo_path
        update_data.logoFileName = logo.filename

    if Signature:
        signature_path = os.path.join(UPLOAD_SIGNATURE_DIR, Signature.filename)
        with open(signature_path, "wb") as f:
            f.write(await Signature.read())
        update_data.Signature = signature_path
        update_data.SignatureFileName = Signature.filename

    company = await update_company(db, company_id, update_data)
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    return {"message": "Company updated successfully", "data": company.Company_code}


@router.delete("/{company_id}", response_model=dict)
async def delete_company_api(company_id: int, db: AsyncSession = Depends(get_db)):
    company = await delete_company(db, company_id)
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    return {"message": "Company deleted successfully", "data": company.Company_code}


@router.get("/special/max", response_model=int)
async def get_max_company_code_endpoint(db: AsyncSession = Depends(get_db)):
    max_code = await get_max_Company_code(db)
    return max_code

@router.get("/{Company_code}", response_model=CompanyResponse)
async def read_company(
    Company_code: int, 
    db: AsyncSession = Depends(get_db),
):
    db_company = await get_event_super(db, Company_code=Company_code)
    if db_company is None:
        raise HTTPException(status_code=404, detail="Company not found")
    return db_company




@router.get("/by-firm/{firm_code}")
async def get_companies_by_firm(firm_code: int, db: AsyncSession = Depends(get_db)):
    companies = await get_companies_by_firm_code(db, firm_code)
    if not companies:
        return {"message": "No companies found for this firm", "companies": []}
    return {"companies": companies}