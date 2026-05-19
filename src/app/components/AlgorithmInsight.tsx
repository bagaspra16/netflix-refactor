import { motion } from "motion/react";
import { Brain, Users, Tag, Zap } from "lucide-react";
import { useState } from "react";

export function AlgorithmInsight() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="fixed bottom-8 left-8 z-40 bg-black/90 border border-purple-500/30 rounded-lg backdrop-blur-sm overflow-hidden"
      initial={{ width: "60px", height: "60px" }}
      animate={{
        width: isExpanded ? "320px" : "60px",
        height: isExpanded ? "auto" : "60px"
      }}
      transition={{ duration: 0.3 }}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-[60px] h-[60px] flex items-center justify-center hover:bg-purple-500/10 transition-colors"
      >
        <Brain className="w-6 h-6 text-purple-500" />
      </button>

      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 pt-0"
        >
          <h3 className="text-sm font-semibold text-purple-400 mb-3">
            Multi-Layered Algorithm Active
          </h3>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <div className="text-xs font-semibold text-blue-400">Collaborative Filtering</div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  Grouping you into Taste Communities
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <Tag className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <div className="text-xs font-semibold text-green-400">Content-Based Filtering</div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  Analyzing Micro-tags: Gritty, Heist, Mystery
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-yellow-400" />
              </div>
              <div>
                <div className="text-xs font-semibold text-yellow-400">Real-Time Re-ranking</div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  Adapting to your interactions instantly
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10">
            <div className="text-[10px] text-gray-500">
              Hover over content to trigger re-ranking
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
