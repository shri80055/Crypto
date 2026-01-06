// src/components/NewHead.tsx
import React from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { label: "Product", to: "/product" },
  { label: "Insights", to: "/insights" },
  { label: "Docs", to: "/docs" },
  { label: "Community", to: "/community" },
];

export default function NewHead() {
  return (
    <header className="w-full fixed top-0 left-0 z-40">
      <div className="backdrop-blur-sm bg-black/40 border-b border-white/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo / Brand */}
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#bb5b39] via-[#a24a36] to-[#6b2b1a] flex items-center justify-center shadow-sm">
                  {<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="48" height="48" rx="12" fill="url(#grad1)"/>
  <path d="M24 12c6.6 0 12 5.4 12 12s-5.4 12-12 12S12 30.6 12 24s5.4-12 12-12zm0 4a8 8 0 100 16 8 8 0 000-16z" fill="white"/>
  <defs>
    <linearGradient id="grad1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#bb5b39"/>
      <stop offset="50%" stop-color="#a24a36"/>
      <stop offset="100%" stop-color="#6b2b1a"/>
    </linearGradient>
  </defs>
</svg>
}

                </div>
                <span className="text-sm font-semibold text-white tracking-wide">Ostium</span>
              </Link>
            </div>

            {/* Links - hidden on small screens */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((l) => (
                <NavLink
                  to={l.to}
                  key={l.to}
                  className={({ isActive }) =>
                    `text-sm transition-colors ${isActive ? "text-white" : "text-white/75 hover:text-white"}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="hidden sm:inline text-sm text-white/70 hover:text-white"
              >
                Sign in
              </Link>

              <Link
                to="/lunch"
                className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-md text-sm font-semibold bg-gradient-to-r from-[#ff6a3d] to-[#ff893e] shadow-md hover:from-[#ff7a4d] hover:to-[#ff9b5e]"
              >
                Launch App
              </Link>

              {/* Mobile menu button */}
              <div className="lg:hidden">
                <MobileMenu />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* Simple mobile menu: basic dropdown */
function MobileMenu() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((s) => !s)}
        aria-expanded={open}
        aria-label="Toggle menu"
        className="inline-flex items-center justify-center p-2 rounded-md bg-white/6 text-white/90"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 6h16M4 12h16M4 18h16" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-black/70 border border-white/8 rounded-md glass p-3 shadow-lg">
          <nav className="flex flex-col gap-2">
            <NavLink to="/product" className="text-white/90" onClick={() => setOpen(false)}>Product</NavLink>
            <NavLink to="/insights" className="text-white/90" onClick={() => setOpen(false)}>Insights</NavLink>
            <NavLink to="/docs" className="text-white/90" onClick={() => setOpen(false)}>Docs</NavLink>
            <NavLink to="/community" className="text-white/90" onClick={() => setOpen(false)}>Community</NavLink>
            <Link to="/lunch" className="mt-2 px-3 py-2 bg-gradient-to-r from-[#ff6a3d] to-[#ff893e] rounded text-center text-white font-semibold" onClick={() => setOpen(false)}>Launch App</Link>
          </nav>
        </div>
      )}
    </div>
  );
}
