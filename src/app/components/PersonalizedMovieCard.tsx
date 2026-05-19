import { motion } from "motion/react";
import { Play, Plus, ChevronDown, Eye } from "lucide-react";
import { useState } from "react";
import { Poster } from "./Poster";

interface PersonalizedMovieCardProps {
  imageUrl: string;
  alternateImageUrl?: string;
  title: string;
  description?: string;
  microTags?: string[];
  matchScore?: number;
  onInteraction?: () => void;
}

export function PersonalizedMovieCard({
  imageUrl,
  alternateImageUrl,
  title,
  description,
  microTags = [],
  matchScore,
  onInteraction
}: PersonalizedMovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImage, setCurrentImage] = useState(imageUrl);
  const [viewCount, setViewCount] = useState(0);

  const handleHover = () => {
    setIsHovered(true);
    setViewCount(prev => prev + 1);
    if (alternateImageUrl && viewCount > 0) {
      setCurrentImage(alternateImageUrl);
    }
    onInteraction?.();
  };

  return (
    <motion.div
      className="relative flex-shrink-0 w-[300px] h-[170px] rounded-md overflow-hidden cursor-pointer group"
      onHoverStart={handleHover}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Poster
          src={currentImage}
          alt={title}
          title={title}
          className="w-full h-full"
        />
      </motion.div>

      {matchScore && (
        <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded-sm font-semibold">
          {matchScore}% Match
        </div>
      )}

      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent flex flex-col justify-end p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <h3 className="text-white text-sm font-semibold mb-1">{title}</h3>

        {microTags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {microTags.map((tag, index) => (
              <span
                key={index}
                className="text-[10px] px-1.5 py-0.5 bg-white/20 rounded text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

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
          <p className="text-white/80 text-xs line-clamp-2">{description}</p>
        )}
      </motion.div>

      {viewCount > 0 && (
        <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Eye className="w-3 h-3" />
          <span>Re-ranked</span>
        </div>
      )}
    </motion.div>
  );
}
