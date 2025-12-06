from datetime import date
from pydantic import BaseModel
from typing import Optional


class GroupBase(BaseModel):
    Group_name: str
    Company_code: int
    year_code: str
    created_by: Optional[str] = "system"
    modified_by: Optional[str] = "system"



class GroupCreate(GroupBase):
    pass



class GroupUpdate(GroupBase):
    pass



class GroupResponse(GroupBase):
    Group_code: int

    class Config:
        orm_mode = True
