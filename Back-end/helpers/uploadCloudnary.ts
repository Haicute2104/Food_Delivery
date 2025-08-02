import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dvy8r50mr',
  api_key: process.env.CLOUDINARY_API_KEY || '577785752598158',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'u1ZCQdu0Nx4HaVKZEW8MjinXK9k',
});

export const uploadToCloudinary = (buffer: Buffer): Promise<string> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: 'products' },
      (error, result) => {
        if (result) resolve(result.secure_url);
        else reject(error);
      }
    );
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};