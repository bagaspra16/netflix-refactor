import { TasteCommunityRow } from "../components/TasteCommunityRow";
import { Poster } from "../components/Poster";
import { Play, Info } from "lucide-react";

export function TVShowsPage() {
  const dramaShows = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "Dark",
      description: "Time travel mystery spanning three generations",
      microTags: ["Gritty", "Complex Plot", "Mystery"],
      matchScore: 98
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "Stranger Things",
      description: "Supernatural events in 1980s Indiana",
      microTags: ["Supernatural", "80s Nostalgia", "Friendship"],
      matchScore: 95
    },
    {
      id: "3",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "Breaking Bad",
      description: "Chemistry teacher becomes meth cook",
      microTags: ["Gritty", "Transformation", "Crime"],
      matchScore: 96
    },
    {
      id: "4",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "Ozark",
      description: "Family money laundering operation",
      microTags: ["Gritty", "Strong Female Lead", "Family Drama"],
      matchScore: 94
    },
    {
      id: "5",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "The Crown",
      description: "British royal family drama",
      microTags: ["Historical", "Politics", "Royal Family"],
      matchScore: 88
    }
  ];

  const comedyShows = [
    {
      id: "6",
      imageUrl: "https://images.unsplash.com/photo-1717903775083-8ad2a38483a5?w=400",
      title: "The Office",
      description: "Mockumentary workplace comedy",
      microTags: ["Comedy", "Workplace", "Mockumentary"],
      matchScore: 92
    },
    {
      id: "7",
      imageUrl: "https://images.unsplash.com/photo-1618343931116-fadc431fdec3?w=400",
      title: "Brooklyn Nine-Nine",
      description: "Detective comedy series",
      microTags: ["Comedy", "Police", "Ensemble Cast"],
      matchScore: 90
    },
    {
      id: "8",
      imageUrl: "https://images.unsplash.com/photo-1627133805065-5083466be4f7?w=400",
      title: "Parks and Recreation",
      description: "Public officials in small town",
      microTags: ["Comedy", "Government", "Feel-Good"],
      matchScore: 89
    },
    {
      id: "9",
      imageUrl: "https://images.unsplash.com/photo-1591111793741-ca30f602a634?w=400",
      title: "Schitt's Creek",
      description: "Wealthy family loses everything",
      microTags: ["Comedy", "Family", "Heartwarming"],
      matchScore: 91
    },
    {
      id: "10",
      imageUrl: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=400",
      title: "Community",
      description: "Study group at community college",
      microTags: ["Comedy", "Meta-Humor", "Ensemble"],
      matchScore: 87
    }
  ];

  const scifiShows = [
    {
      id: "11",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "Black Mirror",
      description: "Anthology of tech-gone-wrong stories",
      microTags: ["Sci-Fi", "Anthology", "Dystopian"],
      matchScore: 93
    },
    {
      id: "12",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "The Expanse",
      description: "Political thriller set in colonized solar system",
      microTags: ["Sci-Fi", "Space Opera", "Political"],
      matchScore: 91
    },
    {
      id: "13",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "Altered Carbon",
      description: "Consciousness transfer in cyberpunk future",
      microTags: ["Sci-Fi", "Cyberpunk", "Mystery"],
      matchScore: 86
    },
    {
      id: "14",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "Westworld",
      description: "AI theme park rebellion",
      microTags: ["Sci-Fi", "AI", "Western"],
      matchScore: 89
    },
    {
      id: "15",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "Severance",
      description: "Workers separate work and personal memories",
      microTags: ["Sci-Fi", "Psychological", "Mystery"],
      matchScore: 95
    }
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <div className="relative h-[70vh] mb-8">
        <div className="absolute inset-0">
          <Poster
            src="https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=1920&q=85"
            alt="Featured Show"
            title="Stranger Things"
            priority
            className="absolute inset-0 w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        </div>

        <div className="relative h-full flex flex-col justify-center px-12 max-w-2xl pt-20">
          <span className="text-red-600 text-sm font-semibold mb-2">NEW SEASON</span>
          <h1 className="text-6xl font-bold mb-4">Dark</h1>
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-green-600 text-white text-sm px-3 py-1 rounded font-semibold">
              98% Match
            </span>
            <span className="text-white">2017</span>
            <span className="border border-white/60 text-white text-xs px-2 py-0.5">TV-MA</span>
            <span className="text-white">3 Seasons</span>
          </div>
          <p className="text-lg mb-6 text-gray-300">
            A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations in a small German town.
          </p>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded hover:bg-white/80 transition-colors">
              <Play className="w-6 h-6 fill-black" />
              <span className="font-semibold">Play S1 E1</span>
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
          title="Critically Acclaimed Dramas"
          subtitle="Top picks from critics and your community"
          movies={dramaShows}
          isRealTime={true}
        />
        <TasteCommunityRow
          title="Comedy Series"
          subtitle="Laugh-out-loud shows"
          movies={comedyShows}
          isRealTime={true}
        />
        <TasteCommunityRow
          title="Sci-Fi & Fantasy"
          subtitle="Mind-bending narratives"
          movies={scifiShows}
          isRealTime={true}
        />
      </div>
    </div>
  );
}
