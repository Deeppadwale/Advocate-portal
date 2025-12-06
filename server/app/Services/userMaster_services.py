from requests import session
from sqlalchemy import func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from app.Models.userMaster import userHead, userDetail

async def get_all_users_with_details(db: AsyncSession, skip: int = 0, limit: int = 100):
    result = await db.execute(
        select(userHead)
        .options(selectinload(userHead.details))
        .order_by(userHead.uid)
        .offset(skip)
        .limit(limit)
    )
    users = result.scalars().all()
    return users or []


async def is_user_table_empty(db):
    result = await db.execute(select(func.count(userHead.uid)))
    return result.scalar() == 0


async def is_company_empty(db, company_code: int):
    stmt = select(func.count()).where(userHead.Company_code == company_code)
    result = await db.execute(stmt)
    return result.scalar() == 0


async def create_default_demo_user(db, company_code):

    user = userHead(
        User_Id=1,
        User_Name="demo",
        User_Password="demo",          # required (not nullable)
        Company_code=company_code, # from sessionStorage
        User_Type="A",
    )  

    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user

async def get_user_by_username(db: AsyncSession, username: str) -> userHead:
    result = await db.execute(
        select(userHead).filter(userHead.User_Name == username)
    )
    user = result.scalars().first()
    return user

async def get_user_by_uid(db: AsyncSession, uid: int) -> userHead:
    result = await db.execute(
        select(userHead)
        .options(selectinload(userHead.details))
        .filter(userHead.uid == uid)
    )
    user = result.scalars().first()
    return user

async def authenticate_user(db, username: str, password: str, company_code: int):
    stmt = select(userHead).where(
        userHead.User_Name == username,
        userHead.User_Password == password,
        userHead.Company_code == company_code
    )
    
    result = await db.execute(stmt)
    return result.scalar_one_or_none()



async def update_user_profile(db: AsyncSession, uid: int, update_data: dict) -> userHead:
    result = await db.execute(
        select(userHead).filter(userHead.uid == uid)
    )
    user = result.scalars().first()
    
    if not user:
        return None
    
    for key, value in update_data.items():
        if hasattr(user, key) and value is not None:
            setattr(user, key, value)
    
    await db.commit()
    await db.refresh(user)
    return user

async def update_user_password(db: AsyncSession, uid: int, current_password: str, new_password: str) -> bool:
    result = await db.execute(
        select(userHead).filter(userHead.uid == uid)
    )
    user = result.scalars().first()
    
    if not user:
        return False
    
    if user.User_Password != current_password:
        return False
    
    user.User_Password = new_password
    await db.commit()
    return True

async def get_user_with_details_dict(db: AsyncSession, uid: int) -> dict:
    result = await db.execute(
        select(userHead)
        .options(selectinload(userHead.details))
        .filter(userHead.uid == uid)
    )
    user = result.scalars().first()
    
    if not user:
        return None
    
    user_dict = {
        "uid": user.uid,
        "User_Name": user.User_Name,
        "User_Type": user.User_Type,
        "EmailId": user.EmailId,
        "userfullname": user.userfullname,
        "Mobile": user.Mobile,
        "User_Id": user.User_Id,
        "details": [
            {
                "Detail_Id": detail.Detail_Id,
                "User_Id": detail.User_Id,
                "Program_Name": detail.Program_Name,
                "Tran_Type": detail.Tran_Type,
                "Permission": detail.Permission,
                "Company_code": detail.Company_code,
                "Created_By": detail.Created_By,
                "Modified_By": detail.Modified_By,
                "Created_Date": detail.Created_Date,
                "Modified_Date": detail.Modified_Date,
                "Year_Code": detail.Year_Code,
                "udid": detail.udid,
                "uid": detail.uid,
                "canView": detail.canView,
                "canEdit": detail.canEdit,
                "canSave": detail.canSave,
                "canDelete": detail.canDelete,
                "DND": detail.DND,
                "menuNames": detail.menuNames
            }
            for detail in user.details
        ] if user.details else []
    }
    
    return user_dict