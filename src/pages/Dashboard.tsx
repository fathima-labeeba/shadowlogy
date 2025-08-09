// TODO: THIS IS THE DEFAULT DASHBOARD PAGE THAT THE USER WILL SEE AFTER AUTHENTICATION. ADD MAIN FUNCTIONALITY HERE.
// This is the entry point for users who have just signed in

import { Protected } from "@/lib/protected-page";
import { motion } from "framer-motion";
import { ShadowReader } from "@/components/ShadowReader";
import { ShadowHistory } from "@/components/ShadowHistory";
import { UserButton } from "@/components/auth/UserButton";
import { Brain } from "lucide-react";

export default function Dashboard() {
  return (
    <Protected>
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
            <UserButton />
          </div>
        </motion.nav>

        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Shadow Reader */}
              <div>
                <ShadowReader />
              </div>
              
              {/* Shadow History */}
              <div>
                <ShadowHistory />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Protected>
  );
}