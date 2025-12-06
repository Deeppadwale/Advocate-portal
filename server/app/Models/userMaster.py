from sqlalchemy import Column, Integer, String, Date, Boolean, ForeignKey, CHAR
from sqlalchemy.orm import relationship
from .database import Base


class userHead(Base):
    __tablename__ = "userHead"

    uid = Column(Integer, primary_key=True, autoincrement=True)   # ONLY identity column

    User_Id = Column(Integer)   # Removed autoincrement=True
    User_Name = Column(String(50), nullable=False)
    User_Type = Column(CHAR(1), nullable=False)
    # Password = Column(String(50), nullable=False)
    EmailId = Column(String(50))
    Company_code = Column(Integer)
    Mobile = Column(String(100))
    RetryAttempts = Column(Integer)
    IsLocked = Column(Boolean)
    LockedDateTime = Column(Date)
    Branch_Code = Column(Integer)
    userfullname = Column(String(50))
    User_Security = Column(CHAR(1))
    Mobile_Password = Column(String(50))
    Bank_Security = Column(CHAR(1))
    PaymentsPassword = Column(String(500))
    User_Password = Column(String(500))

    details = relationship(
        "userDetail", 
        back_populates="user",
        cascade="all, delete-orphan",
    )


class userDetail(Base):
    __tablename__ = "userDetail"

    udid = Column(Integer, primary_key=True, autoincrement=True)

    Detail_Id = Column(Integer)
    User_Id = Column(Integer, nullable=False)
    Program_Name = Column(String(255))
    Tran_Type = Column(String(2))
    Permission = Column(String(255))
    Company_code = Column(Integer)
    Created_By = Column(String(45))
    Modified_By = Column(String(45))
    Created_Date = Column(Date)
    Modified_Date = Column(Date)
    Year_Code = Column(Integer)

    uid = Column(Integer, ForeignKey("userHead.uid"))  # FK to identity PK

    canView = Column(CHAR(1))
    canEdit = Column(CHAR(1))
    canSave = Column(CHAR(1))
    canDelete = Column(CHAR(1))
    DND = Column(CHAR(1))
    menuNames = Column(String(255))

    user = relationship("userHead", back_populates="details")
