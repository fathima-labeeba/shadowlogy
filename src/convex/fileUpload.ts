import { mutation } from "./_generated/server";
import { getCurrentUser } from "./users";

// Generate upload URL for shadow images
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      throw new Error("User must be authenticated to upload files");
    }
    
    return await ctx.storage.generateUploadUrl();
  },
});
