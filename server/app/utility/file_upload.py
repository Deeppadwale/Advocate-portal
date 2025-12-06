import os
import uuid
from fastapi import UploadFile, HTTPException
from pathlib import Path

# -------------------------
# Directory Setup
# -------------------------
UPLOAD_DIR_IMAGES = "uploads/FIR-images"
UPLOAD_DIR_DOCS = "uploads/FIR-documents"
UPLOAD_DIR_PAPER_CLIP = "uploads/paper-clip-documents"

Path(UPLOAD_DIR_IMAGES).mkdir(parents=True, exist_ok=True)
Path(UPLOAD_DIR_DOCS).mkdir(parents=True, exist_ok=True)
Path(UPLOAD_DIR_PAPER_CLIP).mkdir(parents=True, exist_ok=True)

# -------------------------
# Allowed Types
# -------------------------
ALLOWED_IMAGE_TYPES = [
    "image/jpeg", "image/png", "image/gif",
    "image/webp", "image/svg+xml"
]

ALLOWED_DOC_EXTENSIONS = {
    ".pdf", ".doc", ".docx",
    ".xls", ".xlsx",
    ".ppt", ".pptx",
    ".jpg", ".png"
}

# -------------------------
# Limits
# -------------------------
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB


# -------------------------
# Save FIR Document
# -------------------------
async def save_upload_document(upload_file: UploadFile) -> str:
    try:
        _, ext = os.path.splitext(upload_file.filename)
        ext = ext.lower()

        if ext not in ALLOWED_DOC_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail=f"File type {ext} not supported"
            )

        unique_filename = f"{uuid.uuid4().hex}{ext}"
        file_path = os.path.join(UPLOAD_DIR_DOCS, unique_filename)

        size = 0
        with open(file_path, "wb") as f:
            while True:
                chunk = await upload_file.read(1024 * 1024)
                if not chunk:
                    break

                size += len(chunk)
                if size > MAX_FILE_SIZE:
                    f.close()
                    os.remove(file_path)
                    raise HTTPException(status_code=400, detail="Document too large (max 5MB)")

                f.write(chunk)

        return file_path

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving document: {e}")


# -------------------------
# Save Paper Clip Document
# -------------------------
async def save_upload_paper_clip(upload_file: UploadFile) -> str:
    try:
        _, ext = os.path.splitext(upload_file.filename)
        ext = ext.lower()

        if ext not in ALLOWED_DOC_EXTENSIONS:
            raise HTTPException(status_code=400, detail=f"File type {ext} not supported")

        unique_filename = f"{uuid.uuid4().hex}{ext}"
        file_path = os.path.join(UPLOAD_DIR_PAPER_CLIP, unique_filename)

        size = 0
        with open(file_path, "wb") as f:
            while True:
                chunk = await upload_file.read(1024 * 1024)
                if not chunk:
                    break

                size += len(chunk)
                if size > MAX_FILE_SIZE:
                    f.close()
                    os.remove(file_path)
                    raise HTTPException(status_code=400, detail="Document too large (max 5MB)")

                f.write(chunk)

        return file_path

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving document: {e}")


# -------------------------
# Delete File
# -------------------------
def delete_upload_file(file_path: str):
    try:
        if file_path and os.path.exists(file_path):
            os.remove(file_path)
    except Exception as e:
        print(f"Warning: Could not delete file {file_path}: {e}")
