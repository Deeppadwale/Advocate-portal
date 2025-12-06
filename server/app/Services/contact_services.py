from sqlalchemy import func
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException, status

from app.Models.Contact import Contact
from app.Schemas import Contact_schemas as schemas


# 🟢 Create new Contact
async def create_contact(db: AsyncSession, contact_data: schemas.ContactCreate):

    # Check for duplicate email or number
    result = await db.execute(
        select(Contact).where(
            (Contact.email == contact_data.email) |
            (Contact.number == contact_data.number)
        )
    )
    existing = result.scalar_one_or_none()

    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Contact with this email or number already exists"
        )

    new_contact = Contact(
        name=contact_data.name,
        number=contact_data.number,
        city=contact_data.city,
        address=contact_data.address,
        category=contact_data.category,
        designation=contact_data.designation,
        remark=contact_data.remark,
        other_details=contact_data.other_details,
        email=contact_data.email,
        reference=contact_data.reference,
        reference_name=contact_data.reference_name,
        reference_remark=contact_data.reference_remark,
        special_date=contact_data.special_date,
        date_remark=contact_data.date_remark
    )

    db.add(new_contact)
    await db.commit()
    await db.refresh(new_contact)

    return new_contact


# 📋 Get all contacts
async def get_all_contacts(db: AsyncSession):
    result = await db.execute(select(Contact))
    return result.scalars().all()


# 🔍 Get contact by ID
async def get_contact_by_id(db: AsyncSession, contact_id: int):
    result = await db.execute(select(Contact).where(Contact.contact_id == contact_id))
    return result.scalar_one_or_none()


# ✏️ Update contact
async def update_contact(db: AsyncSession, contact_id: int, contact_data: schemas.ContactUpdate):
    result = await db.execute(select(Contact).where(Contact.contact_id == contact_id))
    contact = result.scalar_one_or_none()

    if not contact:
        return None

    # Update fields
    if contact_data.name:
        contact.name = contact_data.name
    if contact_data.number:
        contact.number = contact_data.number
    if contact_data.city:
        contact.city = contact_data.city
    if contact_data.address:
        contact.address = contact_data.address
    if contact_data.category:
        contact.category = contact_data.category
    if contact_data.designation:
        contact.designation = contact_data.designation
    if contact_data.remark:
        contact.remark = contact_data.remark
    if contact_data.other_details:
        contact.other_details = contact_data.other_details
    if contact_data.email:
        contact.email = contact_data.email
    if contact_data.reference:
        contact.reference = contact_data.reference
    if contact_data.reference_name:
        contact.reference_name = contact_data.reference_name
    if contact_data.reference_remark:
        contact.reference_remark = contact_data.reference_remark
    if contact_data.special_date:
        contact.special_date = contact_data.special_date
    if contact_data.date_remark:
        contact.date_remark = contact_data.date_remark

    db.add(contact)
    await db.commit()
    await db.refresh(contact)

    return contact


# ❌ Delete contact
async def delete_contact(db: AsyncSession, contact_id: int):
    result = await db.execute(select(Contact).where(Contact.contact_id == contact_id))
    contact = result.scalar_one_or_none()

    if not contact:
        return None

    await db.delete(contact)
    await db.commit()
    return True





async def get_max_event_super_id(db: AsyncSession):
    result = await db.execute(select(func.max(Contact.contact_id)))
    max_id = result.scalar()
    return max_id if max_id is not None else 0


# from sqlalchemy import func, select
# from sqlalchemy.ext.asyncio import AsyncSession
# from fastapi import HTTPException, status

# from app.Models.Contact import Contact, ContactDetails
# from app.Schemas import Contact_schemas as schemas


# # 🟢 Create new Contact with details
# from app.Models.Contact import Contact, ContactDetails

# async def create_contact(db: AsyncSession, contact_data: schemas.ContactCreate):
#     new_contact = Contact(
#         name=contact_data.name,
#         number=contact_data.number,
#         city=contact_data.city,
#         address=contact_data.address,
#         category=contact_data.category,
#         designation=contact_data.designation,
#         remark=contact_data.remark,
#         other_details=contact_data.other_details,
#         email=contact_data.email
#     )

#     db.add(new_contact)
#     await db.commit()
#     await db.refresh(new_contact)

#     # create nested details if any
#     for detail in contact_data.details:
#         new_detail = ContactDetails(
#             contact_id=new_contact.contact_id,
#             reference=detail.reference,
#             reference_name=detail.reference_name,
#             reference_remark=detail.reference_remark,
#             special_date=detail.special_date,
#             date_remark=detail.date_remark
#         )
#         db.add(new_detail)

#     await db.commit()
#     return new_contact

# async def get_max_contact_id(db: AsyncSession) -> int:
#     result = await db.execute(select(func.max(Contact.contact_id)))
#     max_id = result.scalar()
#     return max_id if max_id is not None else 0 

# # 📋 Get all contacts with details
# async def get_all_contacts(db: AsyncSession):
#     result = await db.execute(select(Contact))
#     contacts = result.scalars().all()
#     return contacts


# # 🔍 Get contact by ID with details
# async def get_contact_by_id(db: AsyncSession, contact_id: int):
#     result = await db.execute(select(Contact).where(Contact.contact_id == contact_id))
#     contact = result.scalar_one_or_none()
#     return contact


# # ✏️ Update contact with details
# async def update_contact(db: AsyncSession, contact_id: int, contact_data: schemas.ContactUpdate):
#     result = await db.execute(select(Contact).where(Contact.contact_id == contact_id))
#     contact = result.scalar_one_or_none()

#     if not contact:
#         return None

#     # Update head fields
#     for field, value in contact_data.dict(exclude={"details"}, exclude_unset=True).items():
#         setattr(contact, field, value)

#     db.add(contact)
#     await db.commit()
#     await db.refresh(contact)

#     # Update contact details
#     if contact_data.details:
#         # Optionally, you can delete existing details and replace with new ones
#         await db.execute(
#             select(ContactDetails).where(ContactDetails.contact_id == contact.contact_id)
#         )
#         await db.commit()
#         for detail in contact_data.details:
#             new_detail = ContactDetails(
#                 contact_id=contact.contact_id,
#                 reference=detail.reference,
#                 reference_name=detail.reference_name,
#                 reference_remark=detail.reference_remark,
#                 special_date=detail.special_date,
#                 date_remark=detail.date_remark
#             )
#             db.add(new_detail)
#         await db.commit()

#     return contact


# # ❌ Delete contact and its details
# async def delete_contact(db: AsyncSession, contact_id: int):
#     # Delete details first
#     await db.execute(
#         select(ContactDetails).where(ContactDetails.contact_id == contact_id)
#     )
#     await db.commit()

#     result = await db.execute(select(Contact).where(Contact.contact_id == contact_id))
#     contact = result.scalar_one_or_none()
#     if not contact:
#         return None

#     await db.delete(contact)
#     await db.commit()
#     return True


# # 🔢 Get max contact_id


