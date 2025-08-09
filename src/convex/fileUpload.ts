import { mutation } from "./_generated/server";

// Generate upload URL for shadow images
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    // No authentication needed, anyone can upload.
    return await ctx.storage.generateUploadUrl();
  },
});