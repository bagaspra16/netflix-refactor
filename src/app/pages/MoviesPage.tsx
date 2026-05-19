import { TasteCommunityRow } from "../components/TasteCommunityRow";
import { Play, Info } from "lucide-react";
import { Poster } from "../components/Poster";

export function MoviesPage() {
  const actionMovies = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "The Dark Knight",
      description: "Batman faces the Joker in Gotham",
      microTags: ["Action", "Superhero", "Dark"],
      matchScore: 96
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "Mad Max: Fury Road",
      description: "Post-apocalyptic chase thriller",
      microTags: ["Action", "Dystopian", "High-Octane"],
      matchScore: 94
    },
    {
      id: "3",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "John Wick",
      description: "Assassin seeks revenge",
      microTags: ["Action", "Stylish", "Gun-Fu"],
      matchScore: 92
    },
    {
      id: "4",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "Mission: Impossible",
      description: "Impossible missions and stunts",
      microTags: ["Action", "Spy", "Stunts"],
      matchScore: 90
    },
    {
      id: "5",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "The Matrix",
      description: "Reality-bending action sci-fi",
      microTags: ["Action", "Sci-Fi", "Mind-Bending"],
      matchScore: 95
    }
  ];

  const thrillerMovies = [
    {
      id: "6",
      imageUrl: "https://images.unsplash.com/photo-1717903775083-8ad2a38483a5?w=400",
      title: "Inception",
      description: "Dream heist thriller",
      microTags: ["Thriller", "Heist", "Mind-Bending"],
      matchScore: 97
    },
    {
      id: "7",
      imageUrl: "https://images.unsplash.com/photo-1618343931116-fadc431fdec3?w=400",
      title: "Shutter Island",
      description: "Psychological mystery on island asylum",
      microTags: ["Thriller", "Psychological", "Plot Twist"],
      matchScore: 93
    },
    {
      id: "8",
      imageUrl: "https://images.unsplash.com/photo-1627133805065-5083466be4f7?w=400",
      title: "Gone Girl",
      description: "Missing wife mystery",
      microTags: ["Thriller", "Mystery", "Dark"],
      matchScore: 91
    },
    {
      id: "9",
      imageUrl: "https://images.unsplash.com/photo-1591111793741-ca30f602a634?w=400",
      title: "Se7en",
      description: "Serial killer crime thriller",
      microTags: ["Thriller", "Crime", "Dark"],
      matchScore: 94
    },
    {
      id: "10",
      imageUrl: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=400",
      title: "Prisoners",
      description: "Father searches for missing daughter",
      microTags: ["Thriller", "Crime", "Intense"],
      matchScore: 92
    }
  ];

  const dramaMovies = [
    {
      id: "11",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "The Shawshank Redemption",
      description: "Prison drama about hope and friendship",
      microTags: ["Drama", "Prison", "Inspirational"],
      matchScore: 98
    },
    {
      id: "12",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "The Godfather",
      description: "Crime family saga",
      microTags: ["Drama", "Crime", "Classic"],
      matchScore: 97
    },
    {
      id: "13",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "Forrest Gump",
      description: "Simple man's extraordinary life journey",
      microTags: ["Drama", "Heartwarming", "Historical"],
      matchScore: 95
    },
    {
      id: "14",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "Good Will Hunting",
      description: "Genius janitor finds his path",
      microTags: ["Drama", "Coming-of-Age", "Emotional"],
      matchScore: 93
    },
    {
      id: "15",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "The Pursuit of Happyness",
      description: "Struggling father's journey to success",
      microTags: ["Drama", "Inspirational", "True Story"],
      matchScore: 91
    }
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <div className="relative h-[70vh] mb-8">
        <div className="absolute inset-0">
          <Poster
            src="https://images.unsplash.com/photo-1717903775083-8ad2a38483a5?w=1920&q=85"
            alt="Featured Movie"
            title="Inception"
            priority
            className="absolute inset-0 w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        </div>

        <div className="relative h-full flex flex-col justify-center px-12 max-w-2xl pt-20">
          <span className="text-red-600 text-sm font-semibold mb-2">NETFLIX FILM</span>
          <h1 className="text-6xl font-bold mb-4">Inception</h1>
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-green-600 text-white text-sm px-3 py-1 rounded font-semibold">
              97% Match
            </span>
            <span className="text-white">2010</span>
            <span className="border border-white/60 text-white text-xs px-2 py-0.5">PG-13</span>
            <span className="text-white">2h 28m</span>
          </div>
          <p className="text-lg mb-6 text-gray-300">
            A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.
          </p>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded hover:bg-white/80 transition-colors">
              <Play className="w-6 h-6 fill-black" />
              <span className="font-semibold">Play</span>
            </button>
            <button className="flex items-center gap-2 bg-gray-500/70 text-white px-8 py-3 rounded hover:bg-gray-500/50 transition-colors">
              <Info className="w-6 h-6" />
              <span className="font-semibold">More Info</span>
            </button>
          </div>
        </div>
      </div>

      <div className="pb-20">
        <TasteCommunityRow
          title="Action & Adventure"
          subtitle="Adrenaline-pumping blockbusters"
          movies={actionMovies}
          isRealTime={true}
        />
        <TasteCommunityRow
          title="Mind-Bending Thrillers"
          subtitle="Matched by your love for complex plots"
          movies={thrillerMovies}
          isRealTime={true}
        />
        <TasteCommunityRow
          title="Award-Winning Dramas"
          subtitle="Critically acclaimed films"
          movies={dramaMovies}
          isRealTime={true}
        />
      </div>
    </div>
  );
}
