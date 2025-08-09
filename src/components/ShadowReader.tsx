import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/convex/_generated/api";
import { MOODS } from "@/convex/schema";
import { motion } from "framer-motion";
import { Camera, Sparkles, Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useMutation } from "convex/react";
import { useSession } from "@/hooks/useSession";

export function ShadowReader() {
  const { sessionId } = useSession();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentReading, setCurrentReading] = useState<{
    title: string;
    insight: string;
    imageUrl: string;
    mood: string;
  } | null>(null);

  const generateUploadUrl = useMutation(api.fileUpload.generateUploadUrl);
  const createShadowReading = useMutation(api.shadowReadings.createShadowReading);

  const moodOptions = [
    { value: MOODS.HAPPY, label: "😊 Happy", color: "text-yellow-500" },
    { value: MOODS.SAD, label: "😢 Sad", color: "text-blue-500" },
    { value: MOODS.ANGRY, label: "😠 Angry", color: "text-red-500" },
    { value: MOODS.CALM, label: "😌 Calm", color: "text-green-500" },
    { value: MOODS.EXCITED, label: "🤩 Excited", color: "text-orange-500" },
    { value: MOODS.ANXIOUS, label: "😰 Anxious", color: "text-purple-500" },
    { value: MOODS.CONFUSED, label: "😵 Confused", color: "text-gray-500" },
    { value: MOODS.DREAMY, label: "😴 Dreamy", color: "text-indigo-500" },
    { value: MOODS.MYSTERIOUS, label: "🕵️ Mysterious", color: "text-violet-500" },
    { value: MOODS.PLAYFUL, label: "🤪 Playful", color: "text-pink-500" },
  ];

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast.error("Image must be smaller than 10MB");
        return;
      }
      if (!file.type.startsWith('image/')) {
        toast.error("Please select an image file");
        return;
      }
      setSelectedImage(file);
      setCurrentReading(null);
    }
  };

  const handleReadShadow = async () => {
    if (!selectedImage || !selectedMood) {
      toast.error("Please select an image and mood first!");
      return;
    }
    if (!sessionId) {
      toast.error("Session not found. Please refresh the page.");
      return;
    }

    setIsUploading(true);
    setIsGenerating(true);

    try {
      // Upload image
      const uploadUrl = await generateUploadUrl();
      const uploadResult = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": selectedImage.type },
        body: selectedImage,
      });

      if (!uploadResult.ok) {
        throw new Error("Failed to upload image");
      }

      const { storageId } = await uploadResult.json();
      setIsUploading(false);

      // Create shadow reading
      await createShadowReading({
        shadowImageId: storageId,
        mood: selectedMood as any,
        sessionId: sessionId,
      });

      // Simulate processing time for dramatic effect
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Get the image URL for display
      const imageUrl = URL.createObjectURL(selectedImage);
      
      // Generate insight (this would normally come from the backend)
      const insights = {
        [MOODS.HAPPY]: { title: "The Sunshine Shadow Speaks", insight: "Your shadow whispers of hidden adventures waiting to unfold! It senses you're ready to leap into something new, perhaps a creative project that's been dancing in the back of your mind." },
        [MOODS.SAD]: { title: "The Melancholy Shadow's Wisdom", insight: "Your shadow carries the weight of unspoken dreams. It suggests you're processing something beautiful that once was, making space for something even more beautiful to come." },
        [MOODS.ANGRY]: { title: "The Fierce Shadow's Fire", insight: "Your shadow crackles with the energy of change! This anger isn't destructive—it's the fuel for a personal revolution. You're about to break free from something that's been holding you back." },
        [MOODS.CALM]: { title: "The Zen Shadow's Secret", insight: "Your shadow floats in perfect harmony, revealing that you've found a rare inner balance. This calmness is magnetic—people are drawn to your peaceful energy." },
        [MOODS.EXCITED]: { title: "The Electric Shadow Dances", insight: "Your shadow is practically bouncing with anticipation! It senses that something you've been hoping for is about to manifest in the most spectacular way." },
        [MOODS.ANXIOUS]: { title: "The Worried Shadow's Gift", insight: "Your shadow trembles with the sensitivity of someone who cares deeply. This anxiety isn't weakness—it's your intuition working overtime to protect something precious." },
        [MOODS.CONFUSED]: { title: "The Puzzled Shadow's Mystery", insight: "Your shadow swirls with the beautiful chaos of transformation. This confusion isn't lost—it's the universe shuffling the pieces of your life into a better arrangement." },
        [MOODS.DREAMY]: { title: "The Ethereal Shadow Floats", insight: "Your shadow drifts between worlds, revealing that you're receiving messages from your higher self. This dreamy state is actually a superpower—you're accessing creative solutions." },
        [MOODS.MYSTERIOUS]: { title: "The Enigmatic Shadow's Secret", insight: "Your shadow holds secrets that even you don't know yet. This mysterious mood means you're developing hidden talents that will soon surprise everyone, including yourself." },
        [MOODS.PLAYFUL]: { title: "The Mischievous Shadow Grins", insight: "Your shadow giggles with childlike wonder, revealing that your playful spirit is about to unlock doors that seriousness never could." },
      };

      const reading = insights[selectedMood as keyof typeof insights] || insights[MOODS.MYSTERIOUS];
      
      setCurrentReading({
        ...reading,
        imageUrl,
        mood: selectedMood,
      });

      toast.success("Shadow reading complete! 🔮");
    } catch (error) {
      console.error("Error creating shadow reading:", error);
      toast.error("Failed to read your shadow. Please try again!");
    } finally {
      setIsUploading(false);
      setIsGenerating(false);
    }
  };

  const resetReader = () => {
    setSelectedImage(null);
    setSelectedMood("");
    setCurrentReading(null);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="neo-brutal bg-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-2xl font-black">
              <Sparkles className="w-6 h-6 text-primary" />
              <span>SHADOW READER</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {!currentReading ? (
              <>
                {/* Image Upload */}
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-foreground">
                    1. Upload Your Shadow Photo
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                      id="shadow-upload"
                    />
                    <label
                      htmlFor="shadow-upload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors neo-brutal-sm"
                    >
                      {selectedImage ? (
                        <div className="flex items-center space-x-2">
                          <Camera className="w-5 h-5 text-primary" />
                          <span className="font-medium">{selectedImage.name}</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center space-y-2">
                          <Upload className="w-8 h-8 text-muted-foreground" />
                          <span className="text-sm font-medium text-muted-foreground">
                            Click to upload shadow image
                          </span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                {/* Mood Selection */}
                <div className="space-y-4">
                  <label className="block text-sm font-bold text-foreground">
                    2. What's Your Current Mood?
                  </label>
                  <Select value={selectedMood} onValueChange={setSelectedMood}>
                    <SelectTrigger className="neo-brutal-sm">
                      <SelectValue placeholder="Select your vibe..." />
                    </SelectTrigger>
                    <SelectContent>
                      {moodOptions.map((mood) => (
                        <SelectItem key={mood.value} value={mood.value}>
                          <span className={mood.color}>{mood.label}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Read Button */}
                <Button
                  onClick={handleReadShadow}
                  disabled={!selectedImage || !selectedMood || isGenerating}
                  className="w-full neo-brutal bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg py-6"
                >
                  {isUploading ? (
                    "UPLOADING SHADOW..."
                  ) : isGenerating ? (
                    "READING YOUR MIND..."
                  ) : (
                    "READ MY SHADOW 🔮"
                  )}
                </Button>
              </>
            ) : (
              /* Reading Result */
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h3 className="text-2xl font-black text-primary mb-2">
                    {currentReading.title}
                  </h3>
                  <div className="w-full h-48 rounded-lg overflow-hidden neo-brutal-sm mb-4">
                    <img
                      src={currentReading.imageUrl}
                      alt="Your shadow"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="bg-muted neo-brutal-sm p-6 text-left">
                    <p className="text-foreground font-medium leading-relaxed">
                      {currentReading.insight}
                    </p>
                  </div>
                </div>
                
                <Button
                  onClick={resetReader}
                  className="w-full neo-brutal-sm bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold"
                >
                  READ ANOTHER SHADOW
                </Button>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}