import { z } from "zod";

export const singleUploadSchema = z.object({
  body: z.object({
    folder: z.string().optional(),
    publicId: z.string().optional(),
    resourceType: z.enum(["auto", "image", "video"]).optional(),
  }),
  params: z.object({}).optional(),
});

export const multipleUploadSchema = z.object({
  body: z.object({
    folder: z.string().optional(),
    resourceType: z.enum(["auto", "image", "video"]).optional(),
  }),
});

export const deleteSchema = z.object({
  params: z.object({
    publicId: z.string(),
  }),
});

export const replaceSchema = z.object({
  body: z.object({
    folder: z.string().optional(),
    resourceType: z.enum(["auto", "image", "video"]).optional(),
    oldPublicId: z.string().optional(),
    newPublicId: z.string().optional(),
  }),
});
