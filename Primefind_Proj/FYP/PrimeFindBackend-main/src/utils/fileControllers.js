import { cloudinaryV2 as cloudinary } from '../utils/cloudinary.js';

// Upload Single or Multiple Files
export const uploadToCloudinary = async (files) => {
    try {
        let urls = [];
        let publicIds = [];

        if (!Array.isArray(files)) {
            files = [files]; // Convert single file to array
        }

        for (const file of files) {
            const result = await cloudinary.uploader.upload(file.path);
            urls.push(result.secure_url);
            publicIds.push(result.public_id);
        }

        return { urls, publicIds };
    } catch (error) {
        throw new Error("Image upload failed");
    }
};

// Update Single or Multiple Files
export const updateCloudinaryImage = async (oldPublicIds, newFiles) => {
    try {
        let urls = [];
        let publicIds = [];

        if (!Array.isArray(newFiles)) {
            newFiles = [newFiles]; // Convert to array if single file
        }

        if (oldPublicIds) {
            if (!Array.isArray(oldPublicIds)) {
                oldPublicIds = [oldPublicIds]; // Convert to array if single ID
            }
            for (const publicId of oldPublicIds) {
                await cloudinary.uploader.destroy(publicId);
            }
        }

        for (const file of newFiles) {
            const result = await cloudinary.uploader.upload(file.path);
            urls.push(result.secure_url);
            publicIds.push(result.public_id);
        }

        return { urls, publicIds };
    } catch (error) {
        throw new Error("Image update failed");
    }
};

// Delete Single or Multiple Files
export const deleteFromCloudinary = async (publicIds) => {
    try {
        if (!publicIds) return;

        if (!Array.isArray(publicIds)) {
            publicIds = [publicIds]; // Convert to array if single ID
        }

        for (const publicId of publicIds) {
            await cloudinary.uploader.destroy(publicId);
        }
    } catch (error) {
        throw new Error("Image deletion failed");
    }
};
