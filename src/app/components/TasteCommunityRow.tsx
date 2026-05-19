import { ChevronLeft, ChevronRight, Users, Zap } from "lucide-react";
import { PersonalizedMovieCard } from "./PersonalizedMovieCard";
import { useRef, useState } from "react";
import { motion } from "motion/react";

interface Movie {
  id: string;
  imageUrl: string;
  alternateImageUrl?: string;
  title: string;
  description?: string;
  microTags?: string[];
  matchScore?: number;
}

interface TasteCommunityRowProps {
  title: string;
  subtitle?: string;
  movies: Movie[];
  isRealTime?: boolean;
  onInteraction?: () => void;
}

export function TasteCommunityRow({
  title,
  subtitle,
  movies,
  isRealTime = false,
  onInteraction
}: TasteCommunityRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [interactionCount, setInteractionCount] = useState(0);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -600 : 600;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const handleCardInteraction = () => {
    setInteractionCount(prev => prev + 1);
    onInteraction?.();
  };

  return (
    <div className="relative group mb-8">
      <div className="flex items-center gap-3 mb-4 px-12">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-red-600" />
          <h2 className="text-white text-xl">{title}</h2>
        </div>
        {subtitle && (
          <span className="text-gray-400 text-sm">• {subtitle}</span>
        )}
        {isRealTime && interactionCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-1 bg-red-600/20 border border-red-600/50 px-2 py-1 rounded-full"
          >
            <Zap className="w-3 h-3 text-red-500" />
            <span className="text-xs text-red-500">Re-ranked {interactionCount}x</span>
          </motion.div>
        )}
      </div>

      {showLeftArrow && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>
      )}

      {showRightArrow && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      )}

      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex gap-2 overflow-x-auto scrollbar-hide px-12 scroll-smooth"
      >
        {movies.map((movie) => (
          <PersonalizedMovieCard
            key={movie.id}
            imageUrl={movie.imageUrl}
            alternateImageUrl={movie.alternateImageUrl}
            title={movie.title}
            description={movie.description}
            microTags={movie.microTags}
            matchScore={movie.matchScore}
            onInteraction={handleCardInteraction}
          />
        ))}
      </div>
    </div>
  );
}
