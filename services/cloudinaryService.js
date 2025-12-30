import cloudinary from "../config/cloudinary.js";

/**
 * Uploads a buffer (from multer memory storage) to Cloudinary using upload_stream.
 * Supports specifying folder (for organization), public_id, and resource_type (image, video)
 */
export const uploadBuffer = ({ buffer, folder = "", publicId = undefined, resource_type = "auto", transformation = {} }) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, public_id: publicId, resource_type, transformation },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
};

export const deleteByPublicId = async (publicId, options = { resource_type: "image" }) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId, options);
    return result;
  } catch (error) {
    throw error;
  }
};

export const replaceFile = async ({ oldPublicId, buffer, folder = "", resource_type = "auto", newPublicId }) => {
  // Upload new file
  const uploadResult = await uploadBuffer({ buffer, folder, publicId: newPublicId, resource_type });

  // Delete old file if provided and public_id differs
  if (oldPublicId && oldPublicId !== uploadResult.public_id) {
    try {
      await deleteByPublicId(oldPublicId, { resource_type });
    } catch (err) {
      // Log but don't fail the whole operation — caller may want to know
      console.warn("Failed to delete old file:", err.message);
    }
  }

  return uploadResult;
};

export default {
  uploadBuffer,
  deleteByPublicId,
  replaceFile,
};