import React, { useState } from 'react';
import { Sun, Moon, FileText } from 'lucide-react';
import { CiMenuFries } from 'react-icons/ci';
import { IoCloseSharp } from 'react-icons/io5';
import { useTheme } from '../../hooks/useTheme';
import { NAV_LINKS, SOCIAL_LINKS, logo } from '../../data/portfolioData';

export default function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-xl border-b ${
        isDarkMode
          ? 'bg-graphite/90 border-cloud/10'
          : 'bg-cloud/90 border-graphite/10 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl overflow-hidden border shadow-md p-0.5 transition-all ${
              isDarkMode
                ? 'border-cloud/15 bg-graphite'
                : 'border-graphite/10 bg-cloud'
            }`}
          >
            <img src={logo} alt="Tala" className="w-full h-full object-contain" />
          </div>
          <div
            className={`text-xl font-bold ${
              isDarkMode ? 'text-cloud' : 'text-graphite'
            }`}
          >
            Tala Abusheha
          </div>
        </div>

        {/* Desktop Navigation & Actions */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`transition-colors duration-200 relative group font-medium text-sm ${
                  isDarkMode ? 'text-cloud/70 hover:text-cloud' : 'text-graphite/70 hover:text-graphite'
                }`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange group-hover:w-full transition-all duration-200"></span>
              </a>
            ))}
          </nav>

          {/* Resume Link */}
          <a
            href={SOCIAL_LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              isDarkMode
                ? 'bg-cloud/[0.08] text-cloud border-cloud/10 hover:bg-orange hover:text-graphite hover:border-orange'
                : 'bg-graphite/[0.07] text-graphite border-graphite/10 hover:bg-orange hover:text-graphite hover:border-orange'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-orange group-hover:text-graphite" />
            Resume
          </a>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className={`p-2.5 rounded-xl border transition-all duration-200 flex items-center justify-center ${
              isDarkMode
                ? 'bg-graphite border-cloud/15 text-cloud hover:text-orange hover:border-orange/40'
                : 'bg-cloud border-graphite/10 text-graphite hover:text-orange hover:border-orange/40'
            }`}
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 transition-transform duration-300 rotate-0 hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 transition-transform duration-300 -rotate-12 hover:rotate-0" />
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden text-2xl transition-colors ${
              isDarkMode ? 'text-cloud/70 hover:text-cloud' : 'text-graphite/70 hover:text-graphite'
            }`}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <IoCloseSharp /> : <CiMenuFries />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav
          className={`md:hidden backdrop-blur-xl border-b p-5 space-y-3 ${
            isDarkMode
              ? 'bg-graphite/95 border-cloud/10'
              : 'bg-cloud/95 border-graphite/10'
          }`}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`block transition-colors py-2 font-medium text-sm ${
                isDarkMode ? 'text-cloud hover:text-orange' : 'text-graphite hover:text-orange'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
