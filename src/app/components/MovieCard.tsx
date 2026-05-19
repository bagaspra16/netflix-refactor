import { motion } from "motion/react";
import { Play, Plus, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Poster } from "./Poster";

interface MovieCardProps {
  imageUrl: string;
  title: string;
  description?: string;
}

export function MovieCard({ imageUrl, title, description }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative flex-shrink-0 w-[300px] h-[170px] rounded-md overflow-hidden cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <Poster
        src={imageUrl}
        alt={title}
        title={title}
        className="w-full h-full"
      />

      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-white/80 transition-colors">
            <Play className="w-4 h-4 text-black fill-black" />
          </button>
          <button className="w-8 h-8 rounded-full border-2 border-white/60 flex items-center justify-center hover:border-white transition-colors">
            <Plus className="w-4 h-4 text-white" />
          </button>
          <button className="w-8 h-8 rounded-full border-2 border-white/60 flex items-center justify-center hover:border-white transition-colors ml-auto">
            <ChevronDown className="w-4 h-4 text-white" />
          </button>
        </div>
        {description && (
          <p className="text-white text-xs line-clamp-2">{description}</p>
        )}
      </motion.div>
    </motion.div>
  );
}
