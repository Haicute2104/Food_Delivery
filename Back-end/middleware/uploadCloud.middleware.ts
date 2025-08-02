// src/middleware/upload.middleware.ts
import multer from 'multer';

const storage = multer.memoryStorage(); // Lưu file vào RAM tạm
export const upload = multer({ storage });
