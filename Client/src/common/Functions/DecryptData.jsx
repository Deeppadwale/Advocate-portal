// import CryptoJS from 'crypto-js';

// const ENCRYPTION_KEY = import.meta.env.VITE_REACT_APP_API_ENCRYPTION_KEY;

// export const decryptData = (encryptedData) => {
//     try {
//         const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY);
//         const decrypted = bytes.toString(CryptoJS.enc.Utf8);
//         return JSON.parse(decrypted);
//     } catch (error) {
//         console.error('Decryption error:', error);
//         return null;
//     }
// };



import CryptoJS from 'crypto-js';

// ✅ Must match AES_SECRET_KEY in backend .env
const ENCRYPTION_KEY = import.meta.env.VITE_REACT_APP_API_ENCRYPTION_KEY;

export const decryptData = (encryptedData) => {
  try {
    if (!encryptedData) return null;

    const key = CryptoJS.enc.Utf8.parse(ENCRYPTION_KEY);
    const iv = CryptoJS.enc.Utf8.parse(ENCRYPTION_KEY.substring(0, 16));

    const decrypted = CryptoJS.AES.decrypt(encryptedData, key, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    const plaintext = decrypted.toString(CryptoJS.enc.Utf8);
    return JSON.parse(plaintext);
  } catch (error) {
    console.error('Decryption error:', error);
    return null;
  }
};
