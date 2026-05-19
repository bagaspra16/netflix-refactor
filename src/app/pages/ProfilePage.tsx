import { User, Edit, Settings, HelpCircle, LogOut, Award, Clock, TrendingUp, Users, Receipt } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Poster } from "../components/Poster";

export function ProfilePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"activity" | "preferences" | "community">("activity");

  const watchHistory = [
    {
      id: "1",
      title: "Dark",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=300",
      progress: 75,
      lastWatched: "2 hours ago",
      episode: "S2 E8"
    },
    {
      id: "2",
      title: "Breaking Bad",
      imageUrl: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300",
      progress: 100,
      lastWatched: "Yesterday",
      episode: "S5 E16"
    },
    {
      id: "3",
      title: "Money Heist",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=300",
      progress: 45,
      lastWatched: "3 days ago",
      episode: "S3 E4"
    }
  ];

  const tasteCommunities = [
    { name: "Stranger Things Fans", members: "2.4M", matchRate: "98%" },
    { name: "Dark Thriller Enthusiasts", members: "1.8M", matchRate: "95%" },
    { name: "Heist & Crime Lovers", members: "3.1M", matchRate: "92%" }
  ];

  const topMicroTags = [
    { tag: "Gritty", count: 24 },
    { tag: "Mystery", count: 18 },
    { tag: "Strong Female Lead", count: 15 },
    { tag: "Complex Plot", count: 12 },
    { tag: "Heist", count: 10 }
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white pt-24 px-12">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-red-600/20 to-purple-600/20 border border-white/10 rounded-lg p-8 mb-8">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-red-600 flex items-center justify-center text-3xl font-bold">
              <User className="w-12 h-12" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">John Doe</h1>
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
              </div>
              <p className="text-gray-400 mb-4">john.doe@email.com</p>
              <div className="flex flex-wrap gap-3">
                <button className="px-4 py-2 bg-white text-black rounded hover:bg-white/90 transition-colors flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Account Settings
                </button>
                <Link
                  to="/billing"
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded transition-colors flex items-center gap-2"
                >
                  <Receipt className="w-4 h-4" />
                  Manage Billing
                </Link>
                <Link
                  to="/pricing"
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded transition-colors flex items-center gap-2"
                >
                  <TrendingUp className="w-4 h-4" />
                  Plans & Pricing
                </Link>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded transition-colors flex items-center gap-2">
                  <HelpCircle className="w-4 h-4" />
                  Help
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded transition-colors flex items-center gap-2 text-red-400"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
            <div className="bg-black/40 rounded-lg p-4 text-center">
              <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">247</div>
              <div className="text-xs text-gray-400">Hours Watched</div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-6 border-b border-white/10">
          <button
            onClick={() => setActiveTab("activity")}
            className={`px-6 py-3 transition-colors ${
              activeTab === "activity"
                ? "border-b-2 border-red-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Watch Activity
            </div>
          </button>
          <button
            onClick={() => setActiveTab("preferences")}
            className={`px-6 py-3 transition-colors ${
              activeTab === "preferences"
                ? "border-b-2 border-red-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Preferences
            </div>
          </button>
          <button
            onClick={() => setActiveTab("community")}
            className={`px-6 py-3 transition-colors ${
              activeTab === "community"
                ? "border-b-2 border-red-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Taste Communities
            </div>
          </button>
        </div>

        {activeTab === "activity" && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Continue Watching</h2>
            <div className="space-y-4">
              {watchHistory.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#1f1f1f] rounded-lg p-4 flex items-center gap-4 hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                >
                  <Poster
                    src={item.imageUrl}
                    alt={item.title}
                    title={item.title}
                    className="w-32 h-20 rounded flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{item.episode}</p>
                    <div className="w-full bg-gray-700 rounded-full h-1 mb-1">
                      <div
                        className="bg-red-600 h-1 rounded-full"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <p className="text-gray-500 text-xs">{item.progress}% complete</p>
                  </div>
                  <div className="text-gray-400 text-sm">{item.lastWatched}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "preferences" && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Your Top Micro-Tags</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#1f1f1f] rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Most Watched Tags</h3>
                <div className="space-y-3">
                  {topMicroTags.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-sm font-semibold">
                          {index + 1}
                        </div>
                        <span>{item.tag}</span>
                      </div>
                      <span className="text-gray-400">{item.count} shows</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1f1f1f] rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Viewing Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Average Watch Time</span>
                    <span className="font-semibold">2.5 hours/day</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Favorite Genre</span>
                    <span className="font-semibold">Mystery Thriller</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Most Active Time</span>
                    <span className="font-semibold">8-11 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Completion Rate</span>
                    <span className="font-semibold">78%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "community" && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Your Taste Communities</h2>
            <div className="space-y-4">
              {tasteCommunities.map((community, index) => (
                <div
                  key={index}
                  className="bg-[#1f1f1f] rounded-lg p-6 flex items-center justify-between hover:bg-[#2a2a2a] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{community.name}</h3>
                      <p className="text-gray-400 text-sm">{community.members} members</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-500 text-2xl font-bold">{community.matchRate}</div>
                    <div className="text-gray-400 text-xs">Match Rate</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
