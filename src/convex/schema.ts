import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { Infer, v } from "convex/values";

// default user roles. can add / remove based on the project as needed
export const ROLES = {
  ADMIN: "admin",
  USER: "user",
  MEMBER: "member",
} as const;

export const roleValidator = v.union(
  v.literal(ROLES.ADMIN),
  v.literal(ROLES.USER),
  v.literal(ROLES.MEMBER),
);
export type Role = Infer<typeof roleValidator>;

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
    // default auth tables using convex auth.
    ...authTables, // do not remove or modify

    // the users table is the default users table that is brought in by the authTables
    users: defineTable({
      name: v.optional(v.string()), // name of the user. do not remove
      image: v.optional(v.string()), // image of the user. do not remove
      email: v.optional(v.string()), // email of the user. do not remove
      emailVerificationTime: v.optional(v.number()), // email verification time. do not remove
      isAnonymous: v.optional(v.boolean()), // is the user anonymous. do not remove

      role: v.optional(roleValidator), // role of the user. do not remove
    }).index("email", ["email"]), // index for the email. do not remove or modify

    // Shadow readings table
    shadowReadings: defineTable({
      userId: v.id("users"),
      shadowImageId: v.id("_storage"), // Reference to uploaded shadow image
      mood: moodValidator,
      insight: v.string(), // The generated psychological insight
      title: v.string(), // Catchy title for the reading
    }).index("by_user", ["userId"]),
  },
  {
    schemaValidation: false,
  },
);

export default schema;