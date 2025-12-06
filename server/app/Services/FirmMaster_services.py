from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException, status

from app.Models.FirmMaster import FirmMaster
from app.Schemas import firmMaster_Schemas as schemas
from app.utility.security import hash_password, verify_password


# 🟢 Create new firm (Registration)
async def create_firm(db: AsyncSession, firm_data: schemas.FirmMasterCreate):
    # Check if firm name or email already exists
    result = await db.execute(
        select(FirmMaster).where(
            (FirmMaster.Firm_name == firm_data.Firm_name) |
            (FirmMaster.Firm_email == firm_data.Firm_email)
        )
    )
    existing_firm = result.scalar_one_or_none()

    if existing_firm:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Firm name or email already exists"
        )

    # Hash the password before saving
    hashed_password = hash_password(firm_data.Password)

    new_firm = FirmMaster(
        Firm_name=firm_data.Firm_name,
        Firm_email=firm_data.Firm_email,
        Password=hashed_password
    )

    db.add(new_firm)
    await db.commit()
    await db.refresh(new_firm)

    return new_firm


# 📋 Get all firms
async def get_all_firms(db: AsyncSession):
    result = await db.execute(select(FirmMaster))
    return result.scalars().all()


# 🔍 Get firm by ID
async def get_firm_by_id(db: AsyncSession, firm_id: int):
    result = await db.execute(select(FirmMaster).where(FirmMaster.Firm_code == firm_id))
    return result.scalar_one_or_none()


# 🔍 Get firm by Name (for login)

async def get_firm_by_name(db: AsyncSession, firm_name: str):
    result = await db.execute(
        select(FirmMaster).where(FirmMaster.Firm_name == firm_name)
    )
    # ✅ Only take the first match to avoid "MultipleResultsFound"
    return result.scalars().first()



# ✏️ Update a firm
async def update_firm(db: AsyncSession, Firm_code: int, firm_data: schemas.FirmMasterUpdate):
    result = await db.execute(select(FirmMaster).where(FirmMaster.Firm_code == Firm_code))
    firm = result.scalar_one_or_none()

    if not firm:
        return None

    # Update fields
    if firm_data.Firm_name:
        firm.Firm_name = firm_data.Firm_name
    if firm_data.Firm_email:
        firm.Firm_email = firm_data.Firm_email
    if firm_data.Password:
        firm.Password = hash_password(firm_data.Password)  # rehash new password

    db.add(firm)
    await db.commit()
    await db.refresh(firm)

    return firm


# ❌ Delete a firm
async def delete_firm(db: AsyncSession, firm_id: int):
    result = await db.execute(select(FirmMaster).where(FirmMaster.Firm_code == firm_id))
    firm = result.scalar_one_or_none()

    if not firm:
        return None

    await db.delete(firm)
    await db.commit()
    return True


# 🔐 Firm login (used in Controller)
async def login_firm(db: AsyncSession, firm_name: str, password: str):
    firm = await get_firm_by_name(db, firm_name)
    if not firm:
        raise HTTPException(status_code=404, detail="Firm not found")

    if not verify_password(password, firm.Password):
        raise HTTPException(status_code=401, detail="Invalid password")

    return firm
