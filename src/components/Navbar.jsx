import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <header className="w-full border-b border-gray-100 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="9" width="6" height="12" rx="1" fill="#6c5ce7" />
            <rect x="10" y="4" width="6" height="17" rx="1" fill="#6c5ce7" opacity="0.6" />
            <rect x="17" y="12" width="4" height="9" rx="1" fill="#6c5ce7" opacity="0.35" />
          </svg>
          <span className="text-lg font-semibold tracking-tight text-gray-900">
            Structura
          </span>
        </Link>

        <div className="flex-1 max-w-xl">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search architecture, interiors, buildings..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-gray-100 text-sm text-gray-800 placeholder-gray-400 border border-transparent focus:outline-none focus:border-[#6c5ce7] focus:bg-white transition-colors"
            />
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 shrink-0">
          <Link to="/" className="hover:text-gray-900 transition-colors">Explore</Link>
          <Link to="/" className="hover:text-gray-900 transition-colors">Categories</Link>
          <Link to="/" className="hover:text-gray-900 transition-colors">About</Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/upload"
            className="px-4 py-2 rounded-full bg-[#6c5ce7] text-white text-sm font-medium hover:bg-[#5b4bd1] transition-colors"
          >
            Upload
          </Link>

          {currentUser ? (
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-600">
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={logout}
                className="text-sm text-gray-500 hover:text-gray-900"
              >
                Chiqish
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Kirish
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
