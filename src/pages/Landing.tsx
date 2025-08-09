import { AuthButton } from "@/components/auth/AuthButton";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Brain, Camera, Sparkles, Users, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/20">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 py-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg neo-brutal-sm flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-black tracking-tight">SHADOWLOGY</span>
          </div>
          <AuthButton 
            trigger={
              <Button className="neo-brutal-sm bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                GET STARTED
              </Button>
            }
            dashboardTrigger={
              <Button className="neo-brutal-sm bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                DASHBOARD
              </Button>
            }
          />
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="container mx-auto px-4 py-20 text-center"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              SHADOWLOGY
            </h1>
            <p className="text-xl md:text-2xl font-bold text-muted-foreground mb-8">
              Your shadow knows what you're thinking! 🔮
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-card neo-brutal p-8 mb-12 max-w-2xl mx-auto"
          >
            <p className="text-lg font-semibold mb-4">
              Upload a photo of your shadow, tell us your mood, and discover the quirky psychological insights hidden in your silhouette!
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
              <span className="flex items-center"><Camera className="w-4 h-4 mr-1" /> Photo</span>
              <span>+</span>
              <span className="flex items-center"><Brain className="w-4 h-4 mr-1" /> Mood</span>
              <span>=</span>
              <span className="flex items-center"><Sparkles className="w-4 h-4 mr-1" /> Magic</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <AuthButton 
              trigger={
                <Button size="lg" className="neo-brutal bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg px-12 py-6">
                  READ MY SHADOW
                </Button>
              }
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1 }}
        className="container mx-auto px-4 py-20"
      >
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="bg-card neo-brutal p-6 text-center"
          >
            <div className="w-16 h-16 bg-accent rounded-full neo-brutal-sm flex items-center justify-center mx-auto mb-4">
              <Camera className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-black mb-3">SNAP YOUR SHADOW</h3>
            <p className="text-muted-foreground font-medium">
              Upload any photo of your shadow - from dramatic silhouettes to silly hand puppets!
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="bg-card neo-brutal p-6 text-center"
          >
            <div className="w-16 h-16 bg-secondary rounded-full neo-brutal-sm flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-secondary-foreground" />
            </div>
            <h3 className="text-xl font-black mb-3">PICK YOUR VIBE</h3>
            <p className="text-muted-foreground font-medium">
              Select your current mood from our collection of feelings - happy, mysterious, chaotic, zen!
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="bg-card neo-brutal p-6 text-center"
          >
            <div className="w-16 h-16 bg-primary rounded-full neo-brutal-sm flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-black mb-3">GET MIND-READ</h3>
            <p className="text-muted-foreground font-medium">
              Receive a delightfully absurd psychological insight about what's really on your mind!
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Fun Stats */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        className="container mx-auto px-4 py-20"
      >
        <div className="bg-accent neo-brutal p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-black mb-8 text-accent-foreground">
            JOIN THE SHADOW SOCIETY
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-accent-foreground">
            <div>
              <div className="text-4xl font-black mb-2">1,337+</div>
              <div className="font-bold">Shadows Analyzed</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">42</div>
              <div className="font-bold">Mind-Reading Algorithms</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">∞</div>
              <div className="font-bold">Levels of Silliness</div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.4 }}
        className="container mx-auto px-4 py-12 text-center"
      >
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Brain className="w-6 h-6 text-primary" />
          <span className="text-xl font-black">SHADOWLOGY</span>
        </div>
        <p className="text-muted-foreground font-medium">
          Pseudo-psychology for the playfully curious. Results not scientifically verified but 100% entertaining! 🎭
        </p>
      </motion.footer>
    </div>
  );
}