from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

# 🏢 Base Schema
class FirmMasterBase(BaseModel):
    Firm_name: str
    Password: str
    Firm_email: EmailStr


class FirmMasterCreate(FirmMasterBase):
    pass


class FirmMasterUpdate(BaseModel):
    Firm_name: Optional[str] = None
    Password: Optional[str] = None
    Firm_email: Optional[EmailStr] = None


class FirmMasterOut(FirmMasterBase):
    Firm_code: int
    created_at: datetime

    model_config = {"from_attributes": True}  # ✅ replaces orm_mode = True in Pydantic v2


# 🟢 Login Schemas
class FirmLoginRequest(BaseModel):
    Firm_name: str
    Password: str


class FirmLoginResponse(BaseModel):
    message: str
    Firm_code: int
    Firm_name: str
    Firm_email: str


# ✅ FIXED: Proper Pydantic login model
class FirmLogin(BaseModel):
    Firm_name: str
    Password: str

    model_config = {"from_attributes": True}
