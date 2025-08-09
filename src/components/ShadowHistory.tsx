import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/convex/_generated/api";
import { motion } from "framer-motion";
import { History, Sparkles } from "lucide-react";
import { useQuery } from "convex/react";
import { useSession } from "@/hooks/useSession";

export function ShadowHistory() {
  const { sessionId } = useSession();
  const readings = useQuery(
    api.shadowReadings.getUserShadowReadings,
    sessionId ? { sessionId } : "skip"
  );

  const moodEmojis = {
    happy: "😊",
    sad: "😢", 
    angry: "😠",
    calm: "😌",
    excited: "🤩",
    anxious: "😰",
    confused: "😵",
    dreamy: "😴",
    mysterious: "🕵️",
    playful: "🤪",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="neo-brutal bg-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-2xl font-black">
            <History className="w-6 h-6 text-accent" />
            <span>SHADOW HISTORY</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!readings ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : readings.length === 0 ? (
            <div className="text-center py-8">
              <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground font-medium">
                No shadow readings yet! Upload your first shadow to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {readings.map((reading, index) => (
                <motion.div
                  key={reading._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-muted neo-brutal-sm p-4 hover:bg-muted/80 transition-colors"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden neo-brutal-sm flex-shrink-0">
                      {reading.imageUrl ? (
                        <img
                          src={reading.imageUrl}
                          alt="Shadow"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-border flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">
                          {moodEmojis[reading.mood as keyof typeof moodEmojis] || "🔮"}
                        </span>
                        <h4 className="font-bold text-sm truncate">
                          {reading.title}
                        </h4>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {reading.insight}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(reading._creationTime).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}