from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException, status
from app.Models import group_master as models
from app.Schemas import Gropu_master as schemas


async def get_max_group_code(db: AsyncSession):
    result = await db.execute(select(func.max(models.Group_Master.Group_code)))
    max_id = result.scalar()
    return max_id if max_id is not None else 0



async def create_group(db: AsyncSession, group_data: schemas.GroupCreate):
    # Optional: check for duplicate group name for same company
    result = await db.execute(
        select(models.Group_Master).where(
            (models.Group_Master.Group_name == group_data.Group_name) &
            (models.Group_Master.Company_code == group_data.Company_code)
        )
    )
    existing = result.scalar_one_or_none()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Group with this name already exists for the company"
        )

    new_group = models.Group_Master(
        Group_name=group_data.Group_name,
        Company_code=group_data.Company_code,
        year_code=group_data.year_code,
        created_by=group_data.created_by,
        modified_by=group_data.modified_by
    )

    db.add(new_group)
    await db.commit()
    await db.refresh(new_group)
    return new_group


# ---------------- Get all Groups ----------------
async def get_all_groups(db: AsyncSession):
    result = await db.execute(select(models.Group_Master))
    return result.scalars().all()


# ---------------- Get Group by ID ----------------
async def get_group_by_id(db: AsyncSession, group_id: int):
    result = await db.execute(
        select(models.Group_Master).where(models.Group_Master.Group_code == group_id)
    )
    return result.scalar_one_or_none()


# ---------------- Update Group ----------------
async def update_group(db: AsyncSession, group_id: int, group_data: schemas.GroupUpdate):
    result = await db.execute(
        select(models.Group_Master).where(models.Group_Master.Group_code == group_id)
    )
    group = result.scalar_one_or_none()
    if not group:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")

    # Update fields
    if group_data.Group_name:
        group.Group_name = group_data.Group_name
    if group_data.Company_code:
        group.Company_code = group_data.Company_code
    if group_data.year_code:
        group.year_code = group_data.year_code
    if group_data.modified_by:
        group.modified_by = group_data.modified_by

    db.add(group)
    await db.commit()
    await db.refresh(group)
    return group


# ---------------- Delete Group ----------------
async def delete_group(db: AsyncSession, group_id: int):
    result = await db.execute(
        select(models.Group_Master).where(models.Group_Master.Group_code == group_id)
    )
    group = result.scalar_one_or_none()
    if not group:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Group not found")

    await db.delete(group)
    await db.commit()
    return True




