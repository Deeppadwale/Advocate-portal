from datetime import date
from pydantic import BaseModel, EmailStr
from typing import Optional


class ContactBase(BaseModel):
    name: str
    number: str
    city: str
    address: str
    category: str
    designation: str
    remark: Optional[str] = None
    other_details: Optional[str] = None
    email: EmailStr
    reference: Optional[str] = None
    reference_name: Optional[str] = None
    reference_remark: Optional[str] = None
    special_date: Optional[date] = None
    date_remark: Optional[str] = None


class ContactCreate(ContactBase):
    pass


class ContactUpdate(ContactBase):
    pass


class ContactResponse(ContactBase):
    contact_id: int

    class Config:
        orm_mode = True


# from typing import List, Optional
# from datetime import date
# from pydantic import BaseModel, EmailStr

# # ----------------- Contact Details Schemas -----------------
# class ContactDetailsBase(BaseModel):
#     reference: Optional[str] = None
#     reference_name: Optional[str] = None
#     reference_remark: Optional[str] = None
#     special_date: Optional[date] = None
#     date_remark: Optional[str] = None


# class ContactDetailsCreate(ContactDetailsBase):
#     pass


# class ContactDetailsUpdate(ContactDetailsBase):
#     pass


# class ContactDetailsResponse(ContactDetailsBase):
#     contactdetail_id: int
#     contact_id: int

#     class Config:
#         orm_mode = True


# # ----------------- Contact Schemas -----------------
# class ContactBase(BaseModel):
#     name: str
#     city: str
#     number: str
#     address: str
#     category: str
#     designation: str
#     remark: Optional[str] = None
#     other_details: Optional[str] = None
#     email: EmailStr


# class ContactCreate(ContactBase):
#     details: Optional[List[ContactDetailsCreate]] = []  # nested details


# class ContactUpdate(ContactBase):
#     details: Optional[List[ContactDetailsUpdate]] = []


# class ContactResponse(ContactBase):
#     contact_id: int
#     details: List[ContactDetailsResponse] = []

#     class Config:
#         orm_mode = True

