import { useState } from "react";
import { Menu, X } from "lucide-react";
import { COMPANY_INFO } from "../data/siteData";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060b19]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Larger Logo Only with Contained Pulsing Backlight */}
        <a
          href="#"
          aria-label={COMPANY_INFO.name}
          className="group relative inline-flex items-center"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 scale-110 rounded-full bg-sky-500/20 blur-xl animate-pulse"
          />
          <img
            src={logo}
            alt={COMPANY_INFO.name}
            className="relative z-10 h-14 w-auto object-contain drop-shadow-[0_0_12px_rgba(56,189,248,0.3)] transition duration-300 group-hover:scale-105 sm:h-16"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
          >
            Start a Project
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="border-t border-slate-800 bg-[#060b19] px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800/60 hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-lg bg-sky-500 px-4 py-2.5 text-center text-sm font-semibold text-slate-950"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
