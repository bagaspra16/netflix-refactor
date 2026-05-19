import { X, Play, Plus, ThumbsUp, ThumbsDown, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Poster } from "./Poster";

interface MovieDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  movie: {
    title: string;
    imageUrl: string;
    description: string;
    microTags?: string[];
    matchScore?: number;
    year?: string;
    duration?: string;
    rating?: string;
    cast?: string[];
    genres?: string[];
    director?: string;
  };
}

export function MovieDetailModal({ isOpen, onClose, movie }: MovieDetailModalProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [userRating, setUserRating] = useState<"up" | "down" | null>(null);

  const similarMovies = [
    { id: "1", title: "Similar Title 1", imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=300" },
    { id: "2", title: "Similar Title 2", imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=300" },
    { id: "3", title: "Similar Title 3", imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=300" },
    { id: "4", title: "Similar Title 4", imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=300" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-4xl max-h-[90vh] bg-[#181818] rounded-lg overflow-y-auto z-50 scrollbar-hide"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/80 flex items-center justify-center hover:bg-black transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="relative h-[500px]">
              <Poster
                src={movie.imageUrl}
                alt={movie.title}
                title={movie.title}
                priority
                className="absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-12">
                <div className="flex items-center gap-2 mb-4">
                  {movie.matchScore && (
                    <span className="bg-green-600 text-white text-sm px-3 py-1 rounded font-semibold">
                      {movie.matchScore}% Match
                    </span>
                  )}
                  {movie.year && <span className="text-white text-sm">{movie.year}</span>}
                  {movie.rating && (
                    <span className="border border-white/60 text-white text-xs px-2 py-0.5">
                      {movie.rating}
                    </span>
                  )}
                  {movie.duration && <span className="text-white text-sm">{movie.duration}</span>}
                </div>

                <h1 className="text-white text-5xl font-bold mb-6">{movie.title}</h1>

                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded hover:bg-white/80 transition-colors">
                    <Play className="w-6 h-6 fill-black" />
                    <span className="font-semibold">Play</span>
                  </button>
                  <button className="w-12 h-12 rounded-full border-2 border-white/60 flex items-center justify-center hover:border-white transition-colors">
                    <Plus className="w-6 h-6 text-white" />
                  </button>
                  <button
                    onClick={() => setUserRating(userRating === "up" ? null : "up")}
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-colors ${
                      userRating === "up"
                        ? "bg-white border-white"
                        : "border-white/60 hover:border-white"
                    }`}
                  >
                    <ThumbsUp
                      className={`w-5 h-5 ${userRating === "up" ? "text-black" : "text-white"}`}
                    />
                  </button>
                  <button
                    onClick={() => setUserRating(userRating === "down" ? null : "down")}
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-colors ${
                      userRating === "down"
                        ? "bg-white border-white"
                        : "border-white/60 hover:border-white"
                    }`}
                  >
                    <ThumbsDown
                      className={`w-5 h-5 ${userRating === "down" ? "text-black" : "text-white"}`}
                    />
                  </button>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="w-12 h-12 rounded-full border-2 border-white/60 flex items-center justify-center hover:border-white transition-colors ml-auto"
                  >
                    {isMuted ? (
                      <VolumeX className="w-5 h-5 text-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-white" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-12 pt-6">
              <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2">
                  <p className="text-white text-lg mb-6">{movie.description}</p>

                  {movie.microTags && movie.microTags.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-gray-400 text-sm mb-2">Micro-tags:</h3>
                      <div className="flex flex-wrap gap-2">
                        {movie.microTags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-white/10 rounded text-white text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  {movie.cast && (
                    <div>
                      <span className="text-gray-400 text-sm">Cast: </span>
                      <span className="text-white text-sm">{movie.cast.join(", ")}</span>
                    </div>
                  )}
                  {movie.genres && (
                    <div>
                      <span className="text-gray-400 text-sm">Genres: </span>
                      <span className="text-white text-sm">{movie.genres.join(", ")}</span>
                    </div>
                  )}
                  {movie.director && (
                    <div>
                      <span className="text-gray-400 text-sm">Director: </span>
                      <span className="text-white text-sm">{movie.director}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-12">
                <h2 className="text-white text-2xl font-semibold mb-6">More Like This</h2>
                <div className="grid grid-cols-4 gap-4">
                  {similarMovies.map((similar) => (
                    <div
                      key={similar.id}
                      className="bg-[#2f2f2f] rounded-md overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                    >
                      <Poster
                        src={similar.imageUrl}
                        alt={similar.title}
                        title={similar.title}
                        className="w-full h-40"
                      />
                      <div className="p-3">
                        <h3 className="text-white text-sm font-semibold">{similar.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
