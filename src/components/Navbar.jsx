import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="w-full flex items-center justify-between px-4 md:px-10 py-3 border-b bg-[#f3f3f3] sticky top-0 z-50 shadow-sm">

      <Link to="/" className="text-xl md:text-2xl font-bold select-none">
        DevLogin
      </Link>

      {/* DESKTOP MENU */}
      <nav className="hidden md:flex gap-8 lg:gap-10 text-sm text-gray-500">
        <Link to="/" className="relative group">
          <span className="hover:text-gray-700 transition">Home</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
        </Link>
        <Link to="/tournaments" className="relative group">
          <span className="hover:text-gray-700 transition">Tournament</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
        </Link>
        <Link to="/create-tournament" className="relative group">
          <span className="hover:text-gray-700 transition">Create Tournament</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
        </Link>
        <Link to="/" className="relative group">
          <span className="hover:text-gray-700 transition">Support</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
        </Link>
      </nav>

      {/* RIGHT */}
      <div className="hidden md:flex items-center gap-4">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tournament"
          className="bg-primary/50 px-5 py-2 rounded-full text-sm outline-none w-48 lg:w-56 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
        />

        {user ? (
          <Link to={`/users/${user.id}`}>
            <div className="w-9 h-9 rounded-full bg-gray-400 flex items-center justify-center text-white text-sm cursor-pointer hover:opacity-80 transition">
              {user.name?.[0] || user.username?.[0] || "U"}
            </div>
          </Link>
        ) : (
          <>
            <Link to="/register" className="px-4 py-2 border rounded-full text-sm hover:bg-gray-100 transition">
              SIGN UP
            </Link>
            <Link to="/login" className="px-4 py-2 bg-primary rounded-full text-sm font-medium hover:bg-primary-hover transition">
              LOG IN
            </Link>
          </>
        )}
      </div>

      {/* BURGER */}
      <button
        className="md:hidden flex justify-center items-center w-8 h-8 relative z-50"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className={`absolute w-5 h-0.5 bg-black transition-all duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
        <span className={`absolute w-5 h-0.5 bg-black transition-all duration-300 ${open ? "opacity-0" : ""}`} />
        <span className={`absolute w-5 h-0.5 bg-black transition-all duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
      </button>

      {/* OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white p-5 flex flex-col gap-4 z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Link to="/" onClick={() => setOpen(false)} className="text-sm py-2 border-b">Home</Link>
        <Link to="/tournaments" onClick={() => setOpen(false)} className="text-sm py-2 border-b">Tournament</Link>
        <Link to="/create-tournament" onClick={() => setOpen(false)} className="text-sm py-2 border-b">Create Tournament</Link>

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tournament"
          className="bg-[#e8d9a5] px-4 py-2 rounded-full text-sm outline-none mt-2"
        />

        {user ? (
          <>
            <Link
              to={`/users/${user.id}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 mt-2"
            >
              <div className="w-9 h-9 rounded-full bg-gray-400 flex items-center justify-center text-white">
                {user.name?.[0] || user.username?.[0] || "U"}
              </div>
              <span>{user.name || user.username}</span>
            </Link>
            <button
              onClick={() => { handleLogout(); setOpen(false); }}
              className="text-left text-sm text-red-500 py-2"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/register" onClick={() => setOpen(false)} className="text-sm py-2">SIGN UP</Link>
            <Link to="/login" onClick={() => setOpen(false)} className="text-sm py-2">LOG IN</Link>
          </>
        )}
      </div>

    </div>
  );
}
