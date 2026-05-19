import { Search, X, TrendingUp, Clock, Tag } from "lucide-react";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { PersonalizedMovieCard } from "../components/PersonalizedMovieCard";
import { MovieDetailModal } from "../components/MovieDetailModal";

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  useEffect(() => {
    const urlQuery = searchParams.get("q");
    if (urlQuery) {
      setQuery(urlQuery);
    }
  }, [searchParams]);

  const trendingSearches = [
    "Dark psychological thrillers",
    "Stranger Things",
    "Heist movies",
    "Strong female leads",
    "Time travel mysteries"
  ];

  const recentSearches = [
    "Breaking Bad",
    "Gritty crime dramas",
    "Money Heist"
  ];

  const searchResults = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "Dark",
      description: "A missing child sets four families on a frantic hunt for answers",
      microTags: ["Gritty", "Complex Plot", "Mystery"],
      matchScore: 98,
      year: "2017",
      duration: "3 Seasons",
      rating: "TV-MA",
      cast: ["Louis Hofmann", "Karoline Eichhorn", "Lisa Vicari"],
      genres: ["Sci-Fi", "Mystery", "Thriller"],
      director: "Baran bo Odar"
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "Stranger Things",
      description: "When a young boy vanishes, a small town uncovers a mystery",
      microTags: ["Supernatural", "80s Nostalgia", "Friendship"],
      matchScore: 95,
      year: "2016",
      duration: "5 Seasons",
      rating: "TV-14",
      cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder"],
      genres: ["Sci-Fi", "Horror", "Drama"],
      director: "The Duffer Brothers"
    },
    {
      id: "3",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "Mindhunter",
      description: "FBI agents interview serial killers to understand their psychology",
      microTags: ["Crime", "Psychological", "Based on True Events"],
      matchScore: 92,
      year: "2017",
      duration: "2 Seasons",
      rating: "TV-MA",
      cast: ["Jonathan Groff", "Holt McCallany", "Anna Torv"],
      genres: ["Crime", "Drama", "Thriller"],
      director: "David Fincher"
    },
    {
      id: "4",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "Money Heist",
      description: "Criminal mastermind plans the biggest heist in recorded history",
      microTags: ["Heist", "Plot Twist", "International"],
      matchScore: 90,
      year: "2017",
      duration: "5 Seasons",
      rating: "TV-MA",
      cast: ["Álvaro Morte", "Úrsula Corberó", "Itziar Ituño"],
      genres: ["Crime", "Drama", "Thriller"],
      director: "Álex Pina"
    },
    {
      id: "5",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "Breaking Bad",
      description: "Chemistry teacher turns to cooking meth after cancer diagnosis",
      microTags: ["Gritty", "Transformation", "Crime"],
      matchScore: 96,
      year: "2008",
      duration: "5 Seasons",
      rating: "TV-MA",
      cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
      genres: ["Crime", "Drama", "Thriller"],
      director: "Vince Gilligan"
    },
    {
      id: "6",
      imageUrl: "https://images.unsplash.com/photo-1717903775083-8ad2a38483a5?w=400",
      title: "Ozark",
      description: "Financial advisor launders money for a drug cartel",
      microTags: ["Gritty", "Strong Female Lead", "Family Drama"],
      matchScore: 94,
      year: "2017",
      duration: "4 Seasons",
      rating: "TV-MA",
      cast: ["Jason Bateman", "Laura Linney", "Sofia Hublitz"],
      genres: ["Crime", "Drama", "Thriller"],
      director: "Bill Dubuque"
    }
  ];

  const handleMovieClick = (movie: any) => {
    setSelectedMovie(movie);
    setIsDetailOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-24 px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, genre, mood, or micro-tags..."
              className="w-full bg-[#1f1f1f] border border-white/20 rounded-md pl-14 pr-12 py-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-white/40"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            )}
          </div>
        </div>

        {!query ? (
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-red-600" />
                <h2 className="text-white text-xl">Trending Searches</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {trendingSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => setQuery(search)}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-gray-400" />
                <h2 className="text-white text-xl">Recent Searches</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => setQuery(search)}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-sm transition-colors flex items-center gap-2"
                  >
                    <Clock className="w-3 h-3" />
                    {search}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Tag className="w-5 h-5 text-purple-500" />
                <h2 className="text-white text-xl">Popular Micro-Tags</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {["Gritty", "Strong Female Lead", "Heist", "Plot Twist", "Mystery", "International", "Based on True Events"].map((tag, index) => (
                  <button
                    key={index}
                    onClick={() => setQuery(tag)}
                    className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-full text-sm transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-white text-2xl mb-6">
              Search Results for "{query}"
              <span className="text-gray-400 text-lg ml-2">({searchResults.length})</span>
            </h2>
            <div className="grid grid-cols-3 gap-6">
              {searchResults.map((movie) => (
                <div key={movie.id} onClick={() => handleMovieClick(movie)}>
                  <PersonalizedMovieCard
                    imageUrl={movie.imageUrl}
                    title={movie.title}
                    description={movie.description}
                    microTags={movie.microTags}
                    matchScore={movie.matchScore}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieDetailModal
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
          movie={selectedMovie}
        />
      )}
    </div>
  );
}
