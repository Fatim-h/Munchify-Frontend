import { useNavigate } from "react-router-dom";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-40 border-b border-white/20 bg-white/70 backdrop-blur-lg">
      
      <div className="flex items-center justify-between px-4 md:px-6 h-16">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">

          {/* Logo */}
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700 shadow-md">
              
              {/* Simple logo icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="5" rx="1.5" fill="white" />
                <rect x="3" y="10" width="18" height="5" rx="1.5" fill="white" opacity="0.7" />
                <rect x="3" y="17" width="18" height="4" rx="1.5" fill="white" opacity="0.4" />
              </svg>
            </div>

            <span className="text-lg font-bold tracking-tight text-blue-900 hidden sm:block">
              Munchify
            </span>
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* Profile placeholder */}
          <UserMenu />
        </div>
      </div>
    </nav>
  );
}