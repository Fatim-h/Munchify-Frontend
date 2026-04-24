import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);

  // close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleLogout() {
    // later: clear auth token
    navigate("/");
  }

  return (
    <div className="relative" ref={menuRef}>
      
      {/* Avatar button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold"
      >
        U
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-44 rounded-xl bg-white/80 backdrop-blur-lg border border-white/20 shadow-lg p-2 text-sm">
          
          <button
            onClick={() => navigate("/profile")}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-blue-100 transition"
          >
            Profile
          </button>

          <button
            onClick={() => navigate("/settings")}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-blue-100 transition"
          >
            Settings
          </button>

          <hr className="my-2 border-gray-200" />

          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 rounded-lg text-red-500 hover:bg-red-100 transition"
          >
            Logout
          </button>

        </div>
      )}
    </div>
  );
}