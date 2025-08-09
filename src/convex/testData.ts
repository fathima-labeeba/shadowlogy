import { mutation } from "./_generated/server";
import { getCurrentUser } from "./users";

// Add test shadow readings for development
export const addTestData = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      throw new Error("User must be authenticated");
    }

    // Create a dummy storage ID (in real app, this would be an actual uploaded image)
    const dummyStorageId = "test_storage_id" as any;

    const testReadings = [
      {
        userId: user._id,
        shadowImageId: dummyStorageId,
        mood: "happy" as const,
        title: "The Sunshine Shadow Speaks",
        insight: "Your shadow whispers of hidden adventures waiting to unfold! It senses you're ready to leap into something new, perhaps a creative project that's been dancing in the back of your mind. The universe is conspiring to bring you unexpected joy through small, delightful surprises."
      },
      {
        userId: user._id,
        shadowImageId: dummyStorageId,
        mood: "mysterious" as const,
        title: "The Enigmatic Shadow's Secret",
        insight: "Your shadow holds secrets that even you don't know yet. This mysterious mood means you're developing hidden talents that will soon surprise everyone, including yourself. Something you've never tried before will become your new passion."
      },
      {
        userId: user._id,
        shadowImageId: dummyStorageId,
        mood: "playful" as const,
        title: "The Mischievous Shadow Grins",
        insight: "Your shadow giggles with childlike wonder, revealing that your playful spirit is about to unlock doors that seriousness never could. A fun approach to a serious problem will lead to an unexpectedly perfect solution."
      }
    ];

    for (const reading of testReadings) {
      await ctx.db.insert("shadowReadings", reading);
    }

    return "Test data added successfully!";
  },
});
