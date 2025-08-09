import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getCurrentUser } from "./users";
import { moodValidator } from "./schema";

// Generate a fun psychological insight based on mood
const generateInsight = (mood: string): { title: string; insight: string } => {
  const insights = {
    happy: [
      {
        title: "The Sunshine Shadow Speaks",
        insight: "Your shadow whispers of hidden adventures waiting to unfold! It senses you're ready to leap into something new, perhaps a creative project that's been dancing in the back of your mind. The universe is conspiring to bring you unexpected joy through small, delightful surprises."
      },
      {
        title: "Radiant Energy Detected",
        insight: "Your shadow is practically glowing with positive vibes! It reveals you're in a phase where connections with others will bring profound happiness. Someone from your past might resurface with wonderful news, or a new friendship is about to bloom in the most unexpected place."
      }
    ],
    sad: [
      {
        title: "The Melancholy Shadow's Wisdom",
        insight: "Your shadow carries the weight of unspoken dreams. It suggests you're processing something beautiful that once was, making space for something even more beautiful to come. This gentle sadness is actually your soul preparing for a magnificent transformation."
      },
      {
        title: "Depths of Reflection",
        insight: "Your shadow reveals a deep thinker at work. You're not just sad—you're excavating wisdom from life's complexities. This introspective mood is leading you toward a breakthrough understanding about yourself that will change everything."
      }
    ],
    angry: [
      {
        title: "The Fierce Shadow's Fire",
        insight: "Your shadow crackles with the energy of change! This anger isn't destructive—it's the fuel for a personal revolution. You're about to break free from something that's been holding you back, and your shadow is cheering you on with fierce determination."
      },
      {
        title: "Passionate Transformation",
        insight: "Your shadow detects a warrior spirit awakening within you. This intensity you're feeling is actually your inner strength demanding to be heard. You're on the verge of standing up for something important that will inspire others around you."
      }
    ],
    calm: [
      {
        title: "The Zen Shadow's Secret",
        insight: "Your shadow floats in perfect harmony, revealing that you've found a rare inner balance. This calmness is magnetic—people are drawn to your peaceful energy. You're about to become someone's anchor in a storm, and this will bring unexpected rewards."
      },
      {
        title: "Serene Wisdom Emerges",
        insight: "Your shadow whispers of ancient wisdom flowing through you. This tranquil state is preparing you to receive important insights about your life's direction. Trust the quiet voice within—it's about to guide you to something wonderful."
      }
    ],
    excited: [
      {
        title: "The Electric Shadow Dances",
        insight: "Your shadow is practically bouncing with anticipation! It senses that something you've been hoping for is about to manifest in the most spectacular way. Your excitement is a magnet for opportunities—stay open to unexpected invitations."
      },
      {
        title: "Vibrant Energy Unleashed",
        insight: "Your shadow reveals that your enthusiasm is contagious and about to spark something amazing in your community. A project or idea you're passionate about will soon find the perfect collaborators who share your vision."
      }
    ],
    anxious: [
      {
        title: "The Worried Shadow's Gift",
        insight: "Your shadow trembles with the sensitivity of someone who cares deeply. This anxiety isn't weakness—it's your intuition working overtime to protect something precious. Trust that your careful nature is about to prevent a mistake and lead you to safety."
      },
      {
        title: "Protective Instincts Activated",
        insight: "Your shadow reveals a guardian spirit within you. This nervous energy is actually your subconscious preparing you for an important decision. Your heightened awareness will help you navigate a complex situation with grace."
      }
    ],
    confused: [
      {
        title: "The Puzzled Shadow's Mystery",
        insight: "Your shadow swirls with the beautiful chaos of transformation. This confusion isn't lost—it's the universe shuffling the pieces of your life into a better arrangement. Clarity will come through an unexpected conversation this week."
      },
      {
        title: "Cosmic Reorganization",
        insight: "Your shadow reveals that you're in the middle of a mental upgrade! This foggy feeling means your brain is processing new information that will soon crystallize into brilliant insights. Trust the process—genius is brewing."
      }
    ],
    dreamy: [
      {
        title: "The Ethereal Shadow Floats",
        insight: "Your shadow drifts between worlds, revealing that you're receiving messages from your higher self. This dreamy state is actually a superpower—you're accessing creative solutions that logic alone could never reach. Pay attention to your dreams tonight."
      },
      {
        title: "Mystical Visions Incoming",
        insight: "Your shadow whispers of magical possibilities on the horizon. This otherworldly feeling means you're tuned into frequencies most people miss. An artistic or spiritual breakthrough is approaching through the realm of imagination."
      }
    ],
    mysterious: [
      {
        title: "The Enigmatic Shadow's Secret",
        insight: "Your shadow holds secrets that even you don't know yet. This mysterious mood means you're developing hidden talents that will soon surprise everyone, including yourself. Something you've never tried before will become your new passion."
      },
      {
        title: "Hidden Depths Revealed",
        insight: "Your shadow suggests you're like an iceberg—most of your fascinating qualities are still beneath the surface. This enigmatic energy is attracting someone who will help you discover aspects of yourself you never knew existed."
      }
    ],
    playful: [
      {
        title: "The Mischievous Shadow Grins",
        insight: "Your shadow giggles with childlike wonder, revealing that your playful spirit is about to unlock doors that seriousness never could. A fun approach to a serious problem will lead to an unexpectedly perfect solution."
      },
      {
        title: "Joyful Rebellion Brewing",
        insight: "Your shadow dances with the energy of someone about to break delightful rules. This playful mood is your inner child preparing to teach the adults around you how to find magic in ordinary moments. Prepare for spontaneous adventures!"
      }
    ]
  };

  const moodInsights = insights[mood as keyof typeof insights] || insights.mysterious;
  const randomInsight = moodInsights[Math.floor(Math.random() * moodInsights.length)];
  return randomInsight;
};

// Create a new shadow reading
export const createShadowReading = mutation({
  args: {
    shadowImageId: v.id("_storage"),
    mood: moodValidator,
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      throw new Error("User must be authenticated to create shadow reading");
    }

    const { title, insight } = generateInsight(args.mood);

    const readingId = await ctx.db.insert("shadowReadings", {
      userId: user._id,
      shadowImageId: args.shadowImageId,
      mood: args.mood,
      insight,
      title,
    });

    return readingId;
  },
});

// Get all shadow readings for the current user
export const getUserShadowReadings = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      return [];
    }

    const readings = await ctx.db
      .query("shadowReadings")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .order("desc")
      .collect();

    // Get image URLs for each reading
    const readingsWithImages = await Promise.all(
      readings.map(async (reading) => {
        const imageUrl = await ctx.storage.getUrl(reading.shadowImageId);
        return {
          ...reading,
          imageUrl,
        };
      })
    );

    return readingsWithImages;
  },
});

// Get a specific shadow reading
export const getShadowReading = query({
  args: { readingId: v.id("shadowReadings") },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      return null;
    }

    const reading = await ctx.db.get(args.readingId);
    if (!reading || reading.userId !== user._id) {
      return null;
    }

    const imageUrl = await ctx.storage.getUrl(reading.shadowImageId);
    return {
      ...reading,
      imageUrl,
    };
  },
});
