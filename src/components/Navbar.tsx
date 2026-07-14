import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0F2E36]/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 py-3.5 flex items-center justify-between">
        <Link to="/">
          <Logo />
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            to="/"
            data-cursor-hover
            className={`transition-colors ${pathname === "/" ? "text-gold" : "text-white/70 hover:text-white"}`}
          >
            Overview
          </Link>
          <Link
            to="/console"
            data-cursor-hover
            className={`rounded-full px-4 py-1.5 font-semibold transition-colors ${
              pathname === "/console"
                ? "bg-gold text-teal-900"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            Launch Console
          </Link>
        </nav>
      </div>
    </header>
  );
}
