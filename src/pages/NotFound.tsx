import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Brain, Home } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/20 flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <div className="flex items-center justify-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg neo-brutal flex items-center justify-center">
            <Brain className="w-8 h-8 text-primary-foreground" />
          </div>
        </div>
        
        <h1 className="text-6xl font-black mb-4 text-primary">404</h1>
        <h2 className="text-2xl font-black mb-4">SHADOW NOT FOUND</h2>
        <p className="text-muted-foreground font-medium mb-8">
          This page has vanished into the shadows! Even our best shadow readers can't locate it.
        </p>
        
        <Button asChild className="neo-brutal bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
          <Link to="/">
            <Home className="w-4 h-4 mr-2" />
            BACK TO LIGHT
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}