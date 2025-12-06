# from Crypto.Cipher import AES
# from Crypto.Util.Padding import pad, unpad
# import base64
# import json
# import os

# AES_SECRET_KEY = os.environ.get("AES_SECRET_KEY", "12345678901234567890123456789012")

# def encrypt_user_data(data: dict) -> str:
#     """Encrypt user data using AES (CBC) compatible with CryptoJS"""
#     key = AES_SECRET_KEY.encode()
#     iv = AES_SECRET_KEY[:16].encode()
#     raw = json.dumps(data).encode()
#     cipher = AES.new(key, AES.MODE_CBC, iv)
#     ct_bytes = cipher.encrypt(pad(raw, AES.block_size))
#     return base64.b64encode(ct_bytes).decode()

# def decrypt_user_data(encrypted_str: str) -> dict:
#     """Decrypt AES-encrypted user data"""
#     try:
#         key = AES_SECRET_KEY.encode()
#         iv = AES_SECRET_KEY[:16].encode()
#         ct = base64.b64decode(encrypted_str)
#         cipher = AES.new(key, AES.MODE_CBC, iv)
#         pt = unpad(cipher.decrypt(ct), AES.block_size)
#         return json.loads(pt.decode())
#     except Exception:
#         return None




from cryptography.fernet import Fernet
import base64, os

SECRET_KEY = os.getenv("COOKIE_SECRET_KEY")
if not SECRET_KEY:
    SECRET_KEY = base64.urlsafe_b64encode(os.urandom(32))

fernet = Fernet(SECRET_KEY)

def encrypt_data(data: str) -> str:
    return fernet.encrypt(data.encode()).decode()

def decrypt_data(token: str) -> str:
    return fernet.decrypt(token.encode()).decode()
