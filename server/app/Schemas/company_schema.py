# from pydantic import BaseModel, EmailStr
# from typing import Optional

# class CompanyBase(BaseModel):
#     Company_name: str
#     Address_name: str
#     City_name: str
#     State_name: str
#     PIN: str
#     Phone_number: str
#     Email_id: EmailStr
#     Created_BY: str
#     Modified_BY: Optional[str] = None
#     pan_number: str
#     gst_number: str
#     cst_number: str
#     logo: Optional[str] = None
#     Signature: Optional[str] = None
#     logoFileName: Optional[str] = None
#     SignatureFileName: Optional[str] = None


# class CompanyCreate(CompanyBase):
#     Firm_code: int


# class CompanyUpdate(BaseModel):
#     Company_name: Optional[str] = None
#     Address_name: Optional[str] = None
#     City_name: Optional[str] = None
#     State_name: Optional[str] = None
#     PIN: Optional[str] = None
#     Phone_number: Optional[str] = None
#     Email_id: Optional[EmailStr] = None
#     Modified_BY: Optional[str] = None
#     pan_number: Optional[str] = None
#     gst_number: Optional[str] = None
#     cst_number: Optional[str] = None
#     logo: Optional[str] = None
#     Signature: Optional[str] = None
#     logoFileName: Optional[str] = None
#     SignatureFileName: Optional[str] = None


# class CompanyResponse(CompanyBase):
#     Company_code: Optional[int] = None 
#     Firm_code: int

#     class Config:
#         orm_mode = True




from pydantic import BaseModel, EmailStr
from typing import Optional

class CompanyBase(BaseModel):
    Company_name: str
    Address_name: str
    City_name: str
    State_name: str
    PIN: str
    Phone_number: str
    Email_id: EmailStr
    Created_BY: str
    Modified_BY: Optional[str] = None
    pan_number: str
    gst_number: str
    cst_number: str
    logo: Optional[str] = None
    Signature: Optional[str] = None
    logoFileName: Optional[str] = None
    SignatureFileName: Optional[str] = None

class CompanyCreate(CompanyBase):
    Firm_code: int

class CompanyUpdate(BaseModel):
    Company_name: Optional[str] = None
    Address_name: Optional[str] = None
    City_name: Optional[str] = None
    State_name: Optional[str] = None
    PIN: Optional[str] = None
    Phone_number: Optional[str] = None
    Email_id: Optional[EmailStr] = None
    Modified_BY: Optional[str] = None
    pan_number: Optional[str] = None
    gst_number: Optional[str] = None
    cst_number: Optional[str] = None
    logo: Optional[str] = None
    Signature: Optional[str] = None
    logoFileName: Optional[str] = None
    SignatureFileName: Optional[str] = None

class CompanyResponse(CompanyBase):
    Company_code: int
    Firm_code: int

    class Config:
        orm_mode = True 
