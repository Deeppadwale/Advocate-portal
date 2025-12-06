from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.Schemas import Gropu_master as schemas
from app.Services import Group_services as service
from app.Models.database import get_db  # AsyncSession dependency

router = APIRouter(
    prefix="/groups",
    tags=["Groups"]
)

@router.get("/max-id", response_model=int)
async def get_max_group_code(db: AsyncSession = Depends(get_db)):
    return await service.get_max_group_code(db)


# ---------------- Create Group ----------------
@router.post("/", response_model=schemas.GroupResponse)
async def create_group(group: schemas.GroupCreate, db: AsyncSession = Depends(get_db)):
    return await service.create_group(db, group)


# ---------------- Get All Groups ----------------
@router.get("/", response_model=List[schemas.GroupResponse])
async def get_groups(db: AsyncSession = Depends(get_db)):
    return await service.get_all_groups(db)


# ---------------- Get Group by ID ----------------
@router.get("/{group_id}", response_model=schemas.GroupResponse)
async def get_group(group_id: int, db: AsyncSession = Depends(get_db)):
    group = await service.get_group_by_id(db, group_id)
    if not group:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")
    return group


# ---------------- Update Group ----------------
@router.put("/{group_id}", response_model=schemas.GroupResponse)
async def update_group(group_id: int, group: schemas.GroupUpdate, db: AsyncSession = Depends(get_db)):
    updated_group = await service.update_group(db, group_id, group)
    return updated_group


# ---------------- Delete Group ----------------
@router.delete("/{group_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_group(group_id: int, db: AsyncSession = Depends(get_db)):
    await service.delete_group(db, group_id)
    return {"detail": "Group deleted successfully"}




