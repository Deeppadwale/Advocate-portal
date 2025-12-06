from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from app.Models.database import get_db
from app.Schemas import firmMaster_Schemas as schemas
from app.Services import FirmMaster_services as firm_service
from app.utility.security import verify_password 

router = APIRouter(
    prefix="/firms",
    tags=["Firms"]
)

# Create a new firm
@router.post("/", response_model=schemas.FirmMasterOut, status_code=status.HTTP_201_CREATED)
async def create_firm(
    firm_data: schemas.FirmMasterCreate,
    db: AsyncSession = Depends(get_db)
):
    firm = await firm_service.create_firm(db, firm_data)
    return firm

# Get all firms
@router.get("/", response_model=List[schemas.FirmMasterOut])
async def get_all_firms(db: AsyncSession = Depends(get_db)):
    firms = await firm_service.get_all_firms(db)
    return firms


# Get firm by ID
@router.get("/{Firm_code}", response_model=schemas.FirmMasterOut)
async def get_firm_by_id(Firm_code: int, db: AsyncSession = Depends(get_db)):
    firm = await firm_service.get_firm_by_id(db, Firm_code)
    if not firm:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Firm not found")
    return firm


# Update firm details
@router.put("/{Firm_code}", response_model=schemas.FirmMasterOut)
async def update_firm(
    Firm_code: int,
    firm_data: schemas.FirmMasterUpdate,
    db: AsyncSession = Depends(get_db)
):
    firm = await firm_service.update_firm(db, Firm_code, firm_data)
    if not firm:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Firm not found")
    return firm


# Delete a firm
@router.delete("/{Firm_code}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_firm(Firm_code: int, db: AsyncSession = Depends(get_db)):
    deleted = await firm_service.delete_firm(db, Firm_code)
    if not deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Firm not found")
    return None



# 🟢 Firm Login
@router.post("/login", response_model=schemas.FirmLoginResponse)
async def login_firm(
    credentials: schemas.FirmLoginRequest,
    db: AsyncSession = Depends(get_db)
):
    firm = await firm_service.get_firm_by_name(db, credentials.Firm_name)
    if not firm:
        raise HTTPException(status_code=404, detail="Firm not found")

    if not verify_password(credentials.Password, firm.Password):
        raise HTTPException(status_code=401, detail="Invalid password")

    return {
        "message": "Login successful",
        "Firm_code": firm.Firm_code,
        "Firm_name": firm.Firm_name,
        "Firm_email": firm.Firm_email
    }