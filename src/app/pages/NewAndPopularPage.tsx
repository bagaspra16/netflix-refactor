import { TasteCommunityRow } from "../components/TasteCommunityRow";
import { Sparkles, TrendingUp, Calendar } from "lucide-react";
import { useState } from "react";

export function NewAndPopularPage() {
  const [activeTab, setActiveTab] = useState<"new" | "trending" | "coming">("new");

  const newReleases = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "The Last Kingdom S5",
      description: "Final season of the historical drama",
      microTags: ["Historical", "Action", "Drama"],
      matchScore: 94
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "Glass Onion",
      description: "Benoit Blanc returns with a new mystery",
      microTags: ["Mystery", "Comedy", "Ensemble"],
      matchScore: 91
    },
    {
      id: "3",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "Wednesday",
      description: "Addams Family spinoff series",
      microTags: ["Comedy", "Mystery", "Teen"],
      matchScore: 88
    },
    {
      id: "4",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "The Crown S6",
      description: "Final chapter of the royal saga",
      microTags: ["Historical", "Drama", "Royal"],
      matchScore: 92
    },
    {
      id: "5",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "You S4",
      description: "Joe Goldberg's latest obsession",
      microTags: ["Thriller", "Psychological", "Dark"],
      matchScore: 95
    }
  ];

  const trending = [
    {
      id: "6",
      imageUrl: "https://images.unsplash.com/photo-1717903775083-8ad2a38483a5?w=400",
      title: "Squid Game",
      description: "Death game survival drama",
      microTags: ["Thriller", "Survival", "International"],
      matchScore: 96
    },
    {
      id: "7",
      imageUrl: "https://images.unsplash.com/photo-1618343931116-fadc431fdec3?w=400",
      title: "Stranger Things S5",
      description: "Final battle against the Upside Down",
      microTags: ["Sci-Fi", "Horror", "80s"],
      matchScore: 98
    },
    {
      id: "8",
      imageUrl: "https://images.unsplash.com/photo-1627133805065-5083466be4f7?w=400",
      title: "The Witcher S3",
      description: "Geralt's next adventure",
      microTags: ["Fantasy", "Action", "Adventure"],
      matchScore: 89
    },
    {
      id: "9",
      imageUrl: "https://images.unsplash.com/photo-1591111793741-ca30f602a634?w=400",
      title: "Bridgerton S3",
      description: "Regency romance continues",
      microTags: ["Romance", "Period", "Drama"],
      matchScore: 85
    },
    {
      id: "10",
      imageUrl: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=400",
      title: "The Night Agent",
      description: "FBI agent uncovers conspiracy",
      microTags: ["Thriller", "Conspiracy", "Action"],
      matchScore: 90
    }
  ];

  const comingSoon = [
    {
      id: "11",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "Rebel Moon Part 2",
      description: "Epic space opera continues",
      microTags: ["Sci-Fi", "Action", "Epic"],
      matchScore: 87
    },
    {
      id: "12",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "The Three-Body Problem",
      description: "Alien contact sci-fi adaptation",
      microTags: ["Sci-Fi", "Mystery", "Epic"],
      matchScore: 93
    },
    {
      id: "13",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "Avatar: The Last Airbender",
      description: "Live-action adaptation",
      microTags: ["Fantasy", "Adventure", "Family"],
      matchScore: 91
    },
    {
      id: "14",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "House of Cards: Legacy",
      description: "Political drama returns",
      microTags: ["Drama", "Political", "Thriller"],
      matchScore: 88
    },
    {
      id: "15",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "Black Mirror S7",
      description: "New tech nightmares",
      microTags: ["Sci-Fi", "Anthology", "Dark"],
      matchScore: 94
    }
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-24 px-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-6">New & Popular</h1>
        <div className="flex gap-4 border-b border-white/10">
          <button
            onClick={() => setActiveTab("new")}
            className={`px-6 py-3 transition-colors flex items-center gap-2 ${
              activeTab === "new"
                ? "border-b-2 border-red-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            New Releases
          </button>
          <button
            onClick={() => setActiveTab("trending")}
            className={`px-6 py-3 transition-colors flex items-center gap-2 ${
              activeTab === "trending"
                ? "border-b-2 border-red-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            Trending Now
          </button>
          <button
            onClick={() => setActiveTab("coming")}
            className={`px-6 py-3 transition-colors flex items-center gap-2 ${
              activeTab === "coming"
                ? "border-b-2 border-red-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Calendar className="w-4 h-4" />
            Coming Soon
          </button>
        </div>
      </div>

      <div className="pb-20">
        {activeTab === "new" && (
          <>
            <TasteCommunityRow
              title="Just Released"
              subtitle="Fresh content added this week"
              movies={newReleases}
              isRealTime={true}
            />
            <TasteCommunityRow
              title="New This Month"
              subtitle="Latest additions to the catalog"
              movies={newReleases}
              isRealTime={true}
            />
          </>
        )}

        {activeTab === "trending" && (
          <>
            <TasteCommunityRow
              title="Top 10 in Your Country"
              subtitle="Most watched right now"
              movies={trending}
              isRealTime={true}
            />
            <TasteCommunityRow
              title="Trending in Your Taste Community"
              subtitle="Popular among Stranger Things fans"
              movies={trending}
              isRealTime={true}
            />
          </>
        )}

        {activeTab === "coming" && (
          <>
            <div className="mb-6 bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-2">
                Get notified about new releases matching your preferences
              </h2>
              <p className="text-gray-300 text-sm mb-4">
                We'll send you personalized alerts based on your Taste Communities and Micro-tags
              </p>
              <button className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded transition-colors">
                Enable Notifications
              </button>
            </div>
            <TasteCommunityRow
              title="Coming This Month"
              subtitle="Highly anticipated releases"
              movies={comingSoon}
              isRealTime={true}
            />
            <TasteCommunityRow
              title="Worth the Wait"
              subtitle="Future releases matched to your preferences"
              movies={comingSoon}
              isRealTime={true}
            />
          </>
        )}
      </div>
    </div>
  );
}
