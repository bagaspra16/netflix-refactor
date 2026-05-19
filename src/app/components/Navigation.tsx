import { User } from "lucide-react";
import { PredictiveSearch } from "./PredictiveSearch";
import { NotificationDropdown } from "./NotificationDropdown";
import { Link, useLocation } from "react-router-dom";

// Routes that render their own full-bleed chrome and should not show the global nav.
const HIDDEN_NAV_ROUTES = ["/login", "/register", "/checkout", "/payment/success"];

export function Navigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  if (HIDDEN_NAV_ROUTES.some((r) => location.pathname.startsWith(r))) {
    return null;
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black to-transparent transition-all duration-300">
      <div className="flex items-center justify-between px-12 py-4">
        <div className="flex items-center gap-8">
          <Link to="/">
            <h1 className="text-red-600 text-3xl font-bold cursor-pointer hover:text-red-700 transition-colors">
              NETFLIX
            </h1>
          </Link>
          <div className="hidden md:flex items-center gap-5 text-sm">
            <Link
              to="/"
              className={`hover:text-gray-300 transition-colors ${
                isActive("/") ? "font-semibold text-white" : ""
              }`}
            >
              Home
            </Link>
            <Link
              to="/tv-shows"
              className={`hover:text-gray-300 transition-colors ${
                isActive("/tv-shows") ? "font-semibold text-white" : ""
              }`}
            >
              TV Shows
            </Link>
            <Link
              to="/movies"
              className={`hover:text-gray-300 transition-colors ${
                isActive("/movies") ? "font-semibold text-white" : ""
              }`}
            >
              Movies
            </Link>
            <Link
              to="/new-and-popular"
              className={`hover:text-gray-300 transition-colors ${
                isActive("/new-and-popular") ? "font-semibold text-white" : ""
              }`}
            >
              New & Popular
            </Link>
            <Link
              to="/my-list"
              className={`hover:text-gray-300 transition-colors ${
                isActive("/my-list") ? "font-semibold text-white" : ""
              }`}
            >
              My List
            </Link>
            <Link
              to="/pricing"
              className={`hover:text-gray-300 transition-colors ${
                isActive("/pricing") ? "font-semibold text-white" : ""
              }`}
            >
              Pricing
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <PredictiveSearch />
          <NotificationDropdown />
          <Link to="/profile">
            <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors">
              <User className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}
