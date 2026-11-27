import React from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';
import { NAV_LINKS, SOCIAL_LINKS, logo } from '../../data/portfolioData';

export default function Footer() {
  const { isDarkMode } = useTheme();

  return (
    <footer
      className="border-t border-cloud/10 bg-graphite text-cloud py-12"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 text-center md:text-left">
          {/* Logo & Description */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2.5 mb-3 justify-center md:justify-start">
              <img
                src={logo}
                alt="Tala"
                className="w-9 h-9 rounded-xl border border-cloud/15 bg-graphite p-0.5 object-contain"
              />
              <div className="font-bold text-base text-cloud">
                Tala Abusheha
              </div>
            </div>
            <p className="text-xs max-w-xs leading-relaxed text-cloud/70">
              React Front-End Developer based in Palestine 🇵🇸 crafting refined, responsive, and performance-focused web apps.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-semibold text-xs uppercase tracking-wider mb-3 text-cloud/90">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-cloud/70">
              {NAV_LINKS.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="transition-colors hover:text-orange"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Me */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-semibold text-xs uppercase tracking-wider mb-3 text-cloud/90">
              Connect
            </h3>
            <div className="flex gap-3 justify-center md:justify-start text-xl text-cloud/70">
              <a
                href={SOCIAL_LINKS.linkedIn}
                className="hover:text-orange transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                className="transition-colors hover:text-orange"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                className="hover:text-orange transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-cloud/10 pt-6 text-center">
          <p className="text-xs text-cloud/50">
            © 2026 Tala Abusheha (تالة ابوشيحة) — Front-End React Developer from Palestine 🇵🇸.
          </p>
        </div>
      </div>
    </footer>
  );
}
