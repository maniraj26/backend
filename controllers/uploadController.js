import asyncHandler from "../utils/asyncHandler.js";
import { uploadBuffer, deleteByPublicId, replaceFile } from "../services/cloudinaryService.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";

// Single file upload
export const uploadSingle = asyncHandler(async (req, res) => {
  if (!req.file || !req.file.buffer) {
    return errorResponse(res, { message: "No file provided", status: 400 });
  }

  const { folder = "", publicId, resourceType = "auto" } = req.body || {};

  const result = await uploadBuffer({
    buffer: req.file.buffer,
    folder,
    publicId,
    resource_type: resourceType,
  });

  return successResponse(res, {
    message: "File uploaded",
    data: {
      url: result.secure_url,
      public_id: result.public_id,
      resource_type: result.resource_type,
      width: result.width,
      height: result.height,
    },
    status: 201,
  });
});

// Multiple files
export const uploadMultiple = asyncHandler(async (req, res) => {
  const files = req.files;
  if (!files || !files.length) return errorResponse(res, { message: "No files provided", status: 400 });

  const { folder = "", resourceType = "auto" } = req.body || {};

  const uploads = await Promise.all(
    files.map((file) => uploadBuffer({ buffer: file.buffer, folder, resource_type: resourceType }))
  );

  const data = uploads.map((u) => ({ url: u.secure_url, public_id: u.public_id, resource_type: u.resource_type }));

  return successResponse(res, { message: "Files uploaded", data, status: 201 });
});

// Delete file by public id
export const deleteFile = asyncHandler(async (req, res) => {
  const { publicId } = req.params;
  if (!publicId) return errorResponse(res, { message: "publicId param required", status: 400 });

  const result = await deleteByPublicId(publicId, { resource_type: req.query.resourceType || "image" });

  return successResponse(res, { message: "Deleted", data: result });
});

// Replace file (upload new, delete old)
export const replaceExisting = asyncHandler(async (req, res) => {
  if (!req.file || !req.file.buffer) return errorResponse(res, { message: "No file provided", status: 400 });

  const { oldPublicId, folder = "", newPublicId, resourceType = "auto" } = req.body || {};

  const result = await replaceFile({ oldPublicId, buffer: req.file.buffer, folder, resource_type: resourceType, newPublicId });

  return successResponse(res, { message: "File replaced", data: { url: result.secure_url, public_id: result.public_id } });
});

export default { uploadSingle, uploadMultiple, deleteFile, replaceExisting };
