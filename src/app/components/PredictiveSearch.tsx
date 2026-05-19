import { Search, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const suggestions = [
  { query: "Dark psychological thrillers", tag: "Taste Community" },
  { query: "Gritty crime dramas with strong female leads", tag: "Micro-tag Match" },
  { query: "Stranger Things", tag: "Popular" },
  { query: "Heist movies with plot twists", tag: "Micro-tag Match" },
  { query: "Dark", tag: "Trending in Your Community" }
];

export function PredictiveSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState(suggestions);
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query) {
      const filtered = suggestions.filter(s =>
        s.query.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredSuggestions(filtered);
    } else {
      setFilteredSuggestions(suggestions);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (searchQuery: string) => {
    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    setIsOpen(false);
    setQuery("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && query) {
      handleSearch(query);
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <div
        className={`flex items-center gap-2 transition-all duration-300 ${
          isOpen ? "bg-black border border-white/30 rounded px-3 py-2 w-80" : ""
        }`}
      >
        <Search
          className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        />
        {isOpen && (
          <>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search by mood, genre, or micro-tags..."
              className="flex-1 bg-transparent outline-none text-sm"
              autoFocus
            />
            <X
              className="w-4 h-4 cursor-pointer hover:text-gray-300"
              onClick={() => {
                setIsOpen(false);
                setQuery("");
              }}
            />
          </>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-black/95 border border-white/20 rounded-md overflow-hidden backdrop-blur-sm z-50">
          <div className="p-2 text-xs text-gray-400 border-b border-white/10">
            Predictive Search • Powered by Metadata
          </div>
          {filteredSuggestions.map((suggestion, index) => (
            <div
              key={index}
              onClick={() => handleSearch(suggestion.query)}
              className="px-4 py-3 hover:bg-white/10 cursor-pointer transition-colors flex items-center justify-between group"
            >
              <span className="text-sm">{suggestion.query}</span>
              <span className="text-xs text-gray-500 group-hover:text-gray-400">
                {suggestion.tag}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
