import { Plus, Check, X, Filter } from "lucide-react";
import { useState } from "react";
import { PersonalizedMovieCard } from "../components/PersonalizedMovieCard";
import { MovieDetailModal } from "../components/MovieDetailModal";

export function MyListPage() {
  const [filter, setFilter] = useState<"all" | "movies" | "shows">("all");
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const myList = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "Dark",
      description: "Time travel mystery spanning generations",
      microTags: ["Gritty", "Complex Plot", "Mystery"],
      matchScore: 98,
      type: "show",
      year: "2017",
      duration: "3 Seasons",
      rating: "TV-MA",
      cast: ["Louis Hofmann", "Karoline Eichhorn"],
      genres: ["Sci-Fi", "Mystery"],
      director: "Baran bo Odar"
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "Inception",
      description: "Dream heist thriller",
      microTags: ["Thriller", "Heist", "Mind-Bending"],
      matchScore: 97,
      type: "movie",
      year: "2010",
      duration: "2h 28m",
      rating: "PG-13",
      cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
      genres: ["Sci-Fi", "Thriller"],
      director: "Christopher Nolan"
    },
    {
      id: "3",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "Breaking Bad",
      description: "Chemistry teacher becomes meth cook",
      microTags: ["Gritty", "Transformation", "Crime"],
      matchScore: 96,
      type: "show",
      year: "2008",
      duration: "5 Seasons",
      rating: "TV-MA",
      cast: ["Bryan Cranston", "Aaron Paul"],
      genres: ["Crime", "Drama"],
      director: "Vince Gilligan"
    },
    {
      id: "4",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "The Shawshank Redemption",
      description: "Prison drama about hope",
      microTags: ["Drama", "Prison", "Inspirational"],
      matchScore: 98,
      type: "movie",
      year: "1994",
      duration: "2h 22m",
      rating: "R",
      cast: ["Tim Robbins", "Morgan Freeman"],
      genres: ["Drama"],
      director: "Frank Darabont"
    },
    {
      id: "5",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "Money Heist",
      description: "Criminal mastermind plans the biggest heist",
      microTags: ["Heist", "Plot Twist", "International"],
      matchScore: 95,
      type: "show",
      year: "2017",
      duration: "5 Seasons",
      rating: "TV-MA",
      cast: ["Álvaro Morte", "Úrsula Corberó"],
      genres: ["Crime", "Drama"],
      director: "Álex Pina"
    },
    {
      id: "6",
      imageUrl: "https://images.unsplash.com/photo-1717903775083-8ad2a38483a5?w=400",
      title: "The Dark Knight",
      description: "Batman faces the Joker",
      microTags: ["Action", "Superhero", "Dark"],
      matchScore: 96,
      type: "movie",
      year: "2008",
      duration: "2h 32m",
      rating: "PG-13",
      cast: ["Christian Bale", "Heath Ledger"],
      genres: ["Action", "Crime"],
      director: "Christopher Nolan"
    },
    {
      id: "7",
      imageUrl: "https://images.unsplash.com/photo-1618343931116-fadc431fdec3?w=400",
      title: "Stranger Things",
      description: "Supernatural events in 1980s Indiana",
      microTags: ["Supernatural", "80s Nostalgia", "Friendship"],
      matchScore: 95,
      type: "show",
      year: "2016",
      duration: "5 Seasons",
      rating: "TV-14",
      cast: ["Millie Bobby Brown", "Finn Wolfhard"],
      genres: ["Sci-Fi", "Horror"],
      director: "The Duffer Brothers"
    },
    {
      id: "8",
      imageUrl: "https://images.unsplash.com/photo-1627133805065-5083466be4f7?w=400",
      title: "Interstellar",
      description: "Space exploration to save humanity",
      microTags: ["Sci-Fi", "Epic", "Emotional"],
      matchScore: 94,
      type: "movie",
      year: "2014",
      duration: "2h 49m",
      rating: "PG-13",
      cast: ["Matthew McConaughey", "Anne Hathaway"],
      genres: ["Sci-Fi", "Drama"],
      director: "Christopher Nolan"
    }
  ];

  const filteredList = filter === "all"
    ? myList
    : myList.filter(item => item.type === (filter === "movies" ? "movie" : "show"));

  const handleMovieClick = (movie: any) => {
    setSelectedMovie(movie);
    setIsDetailOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-24 px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">My List</h1>
            <p className="text-gray-400">
              {filteredList.length} {filter === "all" ? "titles" : filter}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-gray-400" />
            <div className="flex gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded transition-colors ${
                  filter === "all"
                    ? "bg-white text-black"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("shows")}
                className={`px-4 py-2 rounded transition-colors ${
                  filter === "shows"
                    ? "bg-white text-black"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                TV Shows
              </button>
              <button
                onClick={() => setFilter("movies")}
                className={`px-4 py-2 rounded transition-colors ${
                  filter === "movies"
                    ? "bg-white text-black"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                Movies
              </button>
            </div>
          </div>
        </div>

        {filteredList.length === 0 ? (
          <div className="text-center py-20">
            <Plus className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Your list is empty</h2>
            <p className="text-gray-400 mb-6">
              Start building your list by adding titles you want to watch
            </p>
            <button className="px-6 py-3 bg-white text-black rounded hover:bg-white/90 transition-colors">
              Browse Content
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6 pb-20">
            {filteredList.map((item) => (
              <div key={item.id} className="relative group">
                <div onClick={() => handleMovieClick(item)}>
                  <PersonalizedMovieCard
                    imageUrl={item.imageUrl}
                    title={item.title}
                    description={item.description}
                    microTags={item.microTags}
                    matchScore={item.matchScore}
                  />
                </div>
                <button
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/80 border-2 border-white/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black"
                  title="Remove from My List"
                >
                  <Check className="w-5 h-5 text-white" />
                </button>
              </div>
            ))}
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
