import { defineSchema, defineTable } from "convex/server";
import { Infer, v } from "convex/values";

// Mood options for shadow readings
export const MOODS = {
  HAPPY: "happy",
  SAD: "sad",
  ANGRY: "angry",
  CALM: "calm",
  EXCITED: "excited",
  ANXIOUS: "anxious",
  CONFUSED: "confused",
  DREAMY: "dreamy",
  MYSTERIOUS: "mysterious",
  PLAYFUL: "playful",
} as const;

export const moodValidator = v.union(
  v.literal(MOODS.HAPPY),
  v.literal(MOODS.SAD),
  v.literal(MOODS.ANGRY),
  v.literal(MOODS.CALM),
  v.literal(MOODS.EXCITED),
  v.literal(MOODS.ANXIOUS),
  v.literal(MOODS.CONFUSED),
  v.literal(MOODS.DREAMY),
  v.literal(MOODS.MYSTERIOUS),
  v.literal(MOODS.PLAYFUL),
);
export type Mood = Infer<typeof moodValidator>;

const schema = defineSchema(
  {
    // Shadow readings table
    shadowReadings: defineTable({
      sessionId: v.string(), // Anonymous session ID from client
      shadowImageId: v.id("_storage"), // Reference to uploaded shadow image
      mood: moodValidator,
      insight: v.string(), // The generated psychological insight
      title: v.string(), // Catchy title for the reading
    }).index("by_session", ["sessionId"]),
  },
  {
    schemaValidation: false,
  },
);

export default schema;