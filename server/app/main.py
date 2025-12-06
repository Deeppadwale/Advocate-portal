from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from .Models.database import engine, Base
from .Controller import FirmMaster_Controller,company_controller,contact_controller,Groupcode_Controller,userMaster_contoller,lead_generation
import asyncio
import os

app = FastAPI()

# Create upload directory
 

app.include_router(FirmMaster_Controller.router)
app.include_router(contact_controller.router)
app.include_router(company_controller.router)
app.include_router(Groupcode_Controller.router) 
app.include_router(userMaster_contoller.router)
app.include_router(lead_generation.router)
# Serve sponsor PDFs/documents


# CORS settings
app.add_middleware(    
    CORSMiddleware,  
    allow_origins=["http://localhost:5173"],
    # allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
# app.include_router(auth_controller.router)


@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        # Create all tables
        await conn.run_sync(Base.metadata.create_all)

@app.get("/")
async def read_root():
    return {"message": "Welcome to FastAPI with Async MSSQL"}

@app.get("/ping")
async def ping():
    print("PING RECEIVED")
    return {"status": "alive"}


