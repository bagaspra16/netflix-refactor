import { Play, Info, Activity } from "lucide-react";
import { TasteCommunityRow } from "../components/TasteCommunityRow";
import { AlgorithmInsight } from "../components/AlgorithmInsight";
import { Poster } from "../components/Poster";
import { useState, useEffect } from "react";
import { motion } from "motion/react";

export function HomePage() {
  const [userActivity, setUserActivity] = useState(0);
  const [isTracking] = useState(true);

  useEffect(() => {
    const handleInteraction = () => {
      if (isTracking) {
        setUserActivity(prev => prev + 1);
      }
    };

    window.addEventListener('mousemove', handleInteraction);
    window.addEventListener('scroll', handleInteraction);

    return () => {
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
    };
  }, [isTracking]);

  const tasteCommunityStranger = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      alternateImageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "Dark",
      description: "A mind-bending thriller about time travel and family secrets",
      microTags: ["Gritty", "Complex Plot", "Mystery"],
      matchScore: 98
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      alternateImageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "The OA",
      description: "Supernatural mystery with dimension-hopping elements",
      microTags: ["Mystery", "Sci-Fi", "Emotional"],
      matchScore: 95
    },
    {
      id: "3",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "1899",
      description: "Mysterious events unfold on an immigrant ship",
      microTags: ["Period Piece", "Mystery", "International"],
      matchScore: 92
    },
    {
      id: "4",
      imageUrl: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=400",
      title: "Severance",
      description: "Corporate thriller exploring work-life balance taken to extremes",
      microTags: ["Dystopian", "Psychological", "Thought-Provoking"],
      matchScore: 90
    },
    {
      id: "5",
      imageUrl: "https://images.unsplash.com/photo-1717903775083-8ad2a38483a5?w=400",
      title: "Mindhunter",
      description: "FBI agents interview serial killers to solve open cases",
      microTags: ["Crime", "Psychological", "Based on True Events"],
      matchScore: 89
    }
  ];

  const grittyCrimeThrillers = [
    {
      id: "6",
      imageUrl: "https://images.unsplash.com/photo-1627133805065-5083466be4f7?w=400",
      title: "Ozark",
      description: "Financial advisor launders money for a drug cartel",
      microTags: ["Gritty", "Strong Female Lead", "Family Drama"],
      matchScore: 97
    },
    {
      id: "7",
      imageUrl: "https://images.unsplash.com/photo-1618343931116-fadc431fdec3?w=400",
      title: "Breaking Bad",
      description: "Chemistry teacher turns to cooking meth",
      microTags: ["Gritty", "Transformation", "Crime"],
      matchScore: 96
    },
    {
      id: "8",
      imageUrl: "https://images.unsplash.com/photo-1591111793741-ca30f602a634?w=400",
      title: "Narcos",
      description: "The rise and fall of Colombian drug lord Pablo Escobar",
      microTags: ["True Crime", "International", "Intense"],
      matchScore: 94
    },
    {
      id: "9",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=400",
      title: "Peaky Blinders",
      description: "Gang family in post-WWI Birmingham",
      microTags: ["Period Crime", "Strong Female Lead", "Stylish"],
      matchScore: 93
    },
    {
      id: "10",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=400",
      title: "Mare of Easttown",
      description: "Detective investigates murder in Pennsylvania town",
      microTags: ["Mystery", "Strong Female Lead", "Small Town"],
      matchScore: 91
    }
  ];

  const heistAndTwists = [
    {
      id: "11",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=400",
      title: "Money Heist",
      description: "Criminal mastermind plans the biggest heist in recorded history",
      microTags: ["Heist", "Plot Twist", "International"],
      matchScore: 95
    },
    {
      id: "12",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400",
      title: "Lupin",
      description: "Gentleman thief seeks revenge for his father",
      microTags: ["Heist", "Clever", "French"],
      matchScore: 92
    },
    {
      id: "13",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=400",
      title: "Now You See Me",
      description: "Illusionists pull off bank heists during performances",
      microTags: ["Heist", "Magic", "Twist Ending"],
      matchScore: 88
    },
    {
      id: "14",
      imageUrl: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=400",
      title: "The Italian Job",
      description: "Team plans revenge heist in Los Angeles",
      microTags: ["Heist", "Action", "Ensemble Cast"],
      matchScore: 87
    },
    {
      id: "15",
      imageUrl: "https://images.unsplash.com/photo-1717903775083-8ad2a38483a5?w=400",
      title: "Ocean's Eleven",
      description: "Con artist assembles team to rob three casinos",
      microTags: ["Heist", "Stylish", "Ensemble"],
      matchScore: 86
    }
  ];

  return (
    <>
      {isTracking && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-20 right-12 z-40 bg-black/80 border border-green-500/30 rounded-lg px-4 py-2 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-green-500 animate-pulse" />
            <div className="flex flex-col">
              <span className="text-xs text-green-500 font-semibold">Real-Time Tracking Active</span>
              <span className="text-[10px] text-gray-400">
                {userActivity} interactions • Collaborative + Content-Based Filtering
              </span>
            </div>
          </div>
        </motion.div>
      )}

      <div className="relative h-[80vh] mb-8">
        <div className="absolute inset-0">
          <Poster
            src="https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=1920&q=85"
            alt="Featured Movie"
            title="Stranger Things"
            priority
            className="absolute inset-0 w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        </div>

        <div className="relative h-full flex flex-col justify-center px-12 max-w-2xl pt-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-green-600 text-white text-xs px-2 py-1 rounded font-semibold">
              98% Match
            </span>
            <div className="flex gap-1">
              <span className="text-xs px-2 py-1 bg-white/20 rounded">Gritty</span>
              <span className="text-xs px-2 py-1 bg-white/20 rounded">Complex Plot</span>
              <span className="text-xs px-2 py-1 bg-white/20 rounded">Mystery</span>
            </div>
          </div>
          <h2 className="text-5xl font-bold mb-4">Dark</h2>
          <p className="text-lg mb-2 text-gray-300">
            A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.
          </p>
          <p className="text-sm mb-6 text-gray-400 italic">
            Top pick for your Taste Community • People who liked Stranger Things also loved this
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
          title="Your Taste Community: Stranger Things Fans"
          subtitle="Because you watched Stranger Things"
          movies={tasteCommunityStranger}
          isRealTime={true}
        />
        <TasteCommunityRow
          title="Gritty Crime Dramas with Strong Female Leads"
          subtitle="Matched by Micro-tags"
          movies={grittyCrimeThrillers}
          isRealTime={true}
        />
        <TasteCommunityRow
          title="Heist & Plot Twists"
          subtitle="Based on your viewing patterns"
          movies={heistAndTwists}
          isRealTime={true}
        />
      </div>

      <AlgorithmInsight />
    </>
  );
}
