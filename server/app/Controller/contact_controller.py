from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.Models.database import get_db
from app.Schemas import Contact_schemas as schemas
from app.Services.contact_services import (
    create_contact as create_contact_service,
    get_all_contacts as get_all_contacts_service,   
    get_contact_by_id as get_contact_by_id_service,
    update_contact as update_contact_service,
    delete_contact as delete_contact_service,
    get_max_event_super_id as get_last_contact_id_service
)

router = APIRouter(
    prefix="/contacts",
    tags=["Contacts"]
)

@router.get("/last-id", response_model=int)
async def get_last_contact_id(db: AsyncSession = Depends(get_db)):
    return await get_last_contact_id_service(db)
# -------------------- CREATE --------------------
@router.post("/", response_model=schemas.ContactResponse)
async def create_contact(contact_data: schemas.ContactCreate,
                         db: AsyncSession = Depends(get_db)):
    return await create_contact_service(db, contact_data)

# -------------------- GET ALL --------------------
@router.get("/", response_model=list[schemas.ContactResponse])
async def get_all_contacts(db: AsyncSession = Depends(get_db)):
    return await get_all_contacts_service(db)

# -------------------- GET BY ID --------------------
@router.get("/{contact_id}", response_model=schemas.ContactResponse)
async def get_contact(contact_id: int, db: AsyncSession = Depends(get_db)):
    contact = await get_contact_by_id_service(db, contact_id)
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")
    return contact

# -------------------- UPDATE --------------------
@router.put("/{contact_id}", response_model=schemas.ContactResponse)
async def update_contact(contact_id: int,
                         contact_data: schemas.ContactUpdate,
                         db: AsyncSession = Depends(get_db)):
    updated = await update_contact_service(db, contact_id, contact_data)
    if not updated:
        raise HTTPException(status_code=404, detail="Contact not found")
    return updated

# -------------------- DELETE --------------------
@router.delete("/{contact_id}", status_code=status.HTTP_200_OK)
async def delete_contact(contact_id: int, db: AsyncSession = Depends(get_db)):
    deleted = await delete_contact_service(db, contact_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"message": "Contact deleted successfully"}

# -------------------- LAST CONTACT ID --------------------


# from fastapi import APIRouter, Depends, HTTPException, status
# from sqlalchemy.ext.asyncio import AsyncSession
# from typing import List

# from app.Models.Contact import Contact, ContactDetails
# from app.Schemas import Contact_schemas as schemas
# from app.Models.database import get_db
# from app.Services.contact_services import (
#     create_contact,
#     get_all_contacts,
#     get_contact_by_id,
#     update_contact,
#     delete_contact,
#     get_max_contact_id
# )

# router = APIRouter(
#     prefix="/contacts",
#     tags=["Contacts"]
# )

# # 🟢 Create new contact with details
# @router.post("/", response_model=schemas.ContactResponse)
# async def create_new_contact(contact: schemas.ContactCreate, db: AsyncSession = Depends(get_db)):
#     new_contact = await create_contact(db, contact)
#     return new_contact

# @router.get("/max_id", response_model=int)
# async def get_max_id(db: AsyncSession = Depends(get_db)):
#     max_id = await get_max_contact_id(db)
#     return max_id
# # 📋 Get all contacts
# @router.get("/", response_model=List[schemas.ContactResponse])
# async def read_all_contacts(db: AsyncSession = Depends(get_db)):
#     contacts = await get_all_contacts(db)
#     return contacts

# # 🔍 Get contact by ID
# @router.get("/{contact_id}", response_model=schemas.ContactResponse)
# async def read_contact_by_id(contact_id: int, db: AsyncSession = Depends(get_db)):
#     contact = await get_contact_by_id(db, contact_id)
#     if not contact:
#         raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact not found")
#     return contact

# # ✏️ Update contact with details
# @router.put("/{contact_id}", response_model=schemas.ContactResponse)
# async def update_existing_contact(contact_id: int, contact: schemas.ContactUpdate, db: AsyncSession = Depends(get_db)):
#     updated_contact = await update_contact(db, contact_id, contact)
#     if not updated_contact:
#         raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact not found")
#     return updated_contact

# # ❌ Delete contact
# @router.delete("/{contact_id}", status_code=status.HTTP_204_NO_CONTENT)
# async def delete_existing_contact(contact_id: int, db: AsyncSession = Depends(get_db)):
#     deleted = await delete_contact(db, contact_id)
#     if not deleted:
#         raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact not found")
#     return None


