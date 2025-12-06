# from sqlalchemy.ext.asyncio import AsyncSession
# from sqlalchemy.future import select
# from app.Models.Company import Company
# from app.Schemas.company_schema import CompanyCreate, CompanyUpdate


# # ✅ Create Company
# async def create_company(db: AsyncSession, company: CompanyCreate):
#     new_company = Company(**company.dict())
#     db.add(new_company)
#     await db.commit()
#     await db.refresh(new_company)  
#     return new_company


# # ✅ Get All Companies
# async def get_companies(db: AsyncSession):
#     result = await db.execute(select(Company))
#     return result.scalars().all()


# # ✅ Get Company by ID
# async def get_company_by_id(db: AsyncSession, company_id: int):
#     result = await db.execute(select(Company).where(Company.Company_code == company_id))
#     return result.scalar_one_or_none()


# # ✅ Update Company
# async def update_company(db: AsyncSession, company_id: int, update_data: CompanyUpdate):
#     result = await db.execute(select(Company).where(Company.Company_code == company_id))
#     company = result.scalar_one_or_none()
#     if not company:
#         return None

#     for key, value in update_data.dict(exclude_unset=True).items():
#         setattr(company, key, value)

#     await db.commit()
#     await db.refresh(company)
#     return company


# # ✅ Delete Company
# async def delete_company(db: AsyncSession, company_id: int):
#     result = await db.execute(select(Company).where(Company.Company_code == company_id))
#     company = result.scalar_one_or_none()
#     if not company:
#         return None

#     await db.delete(company)
#     await db.commit()
#     return company



import os
from sqlalchemy import func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.Models.Company import Company
from app.Schemas.company_schema import CompanyCreate, CompanyUpdate

# ✅ Folders for file uploads
UPLOAD_LOGO_DIR = "uploads/logo"
UPLOAD_SIGNATURE_DIR = "uploads/signature"
os.makedirs(UPLOAD_LOGO_DIR, exist_ok=True)
os.makedirs(UPLOAD_SIGNATURE_DIR, exist_ok=True)

# ✅ Create Company
async def create_company(db: AsyncSession, company: CompanyCreate):
    new_company = Company(**company.dict())
    db.add(new_company)
    await db.commit()
    await db.refresh(new_company)
    return new_company

# ✅ Get All Companies
async def get_companies(db: AsyncSession):
    result = await db.execute(select(Company))
    return result.scalars().all()

# ✅ Get Company by ID
async def get_company_by_code(db: AsyncSession, company_code: int):
    # Use where() to filter by Company_code
    result = await db.execute(select(Company).where(Company.Company_code == company_code))
    return result.scalar_one_or_none()

# ✅ Update Company
async def update_company(db: AsyncSession, company_id: int, update_data: CompanyUpdate):
    result = await db.execute(select(Company).where(Company.Company_code == company_id))
    company = result.scalar_one_or_none()
    if not company:
        return None

    for key, value in update_data.dict(exclude_unset=True).items():
        setattr(company, key, value)

    await db.commit()
    await db.refresh(company)
    return company

# ✅ Delete Company
async def delete_company(db: AsyncSession, company_id: int):
    result = await db.execute(select(Company).where(Company.Company_code == company_id))
    company = result.scalar_one_or_none()
    if not company:
        return None

    await db.delete(company)
    await db.commit()
    return company



async def get_next_company_code(db: AsyncSession) -> int:
    result = await db.execute(select(func.max(Company.Company_code)))
    max_code = result.scalar()
    return (max_code or 0) + 1


async def get_max_Company_code(db: AsyncSession):
    result = await db.execute(select(func.max(Company.Company_code)))
    max_id = result.scalar()
    return max_id if max_id is not None else 0



async def get_event_super(db: AsyncSession, Company_code: int):
    result = await db.execute(select(Company).filter(Company.Company_code == Company_code))
    return result.scalars().first()

async def get_companies_by_firm_code(db: AsyncSession, firm_code: int):
    """
    Fetch all companies belonging to a specific firm.
    """
    result = await db.execute(
        select(Company).where(Company.Firm_code == firm_code)
    )
    return result.scalars().all()