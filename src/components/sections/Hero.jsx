import React, { useState, useEffect, useRef } from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa6';
import { FileText } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { SOCIAL_LINKS, logo } from '../../data/portfolioData';

export default function Hero() {
  const { isDarkMode } = useTheme();
  const heroRef = useRef(null);

  // Smooth mouse parallax offset
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      // Normalized coordinates from -1 to 1 relative to hero center
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setMouseOffset({ x, y });
    };

    const handleMouseLeave = () => {
      setMouseOffset({ x: 0, y: 0 });
    };

    const heroEl = heroRef.current;
    if (heroEl) {
      heroEl.addEventListener('mousemove', handleMouseMove);
      heroEl.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (heroEl) {
        heroEl.removeEventListener('mousemove', handleMouseMove);
        heroEl.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className={`min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-16 selection:bg-orange/20 selection:text-graphite dark:selection:text-cloud ${
        isDarkMode ? 'bg-graphite' : 'bg-cloud'
      }`}
    >
      <style>{`
        /* Continuous organic floating keyframes for each card */
        @keyframes float-code {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          33% {
            transform: translate3d(-6px, -14px, 0) rotate(-3deg);
          }
          66% {
            transform: translate3d(6px, -8px, 0) rotate(2deg);
          }
        }

        @keyframes float-react {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          35% {
            transform: translate3d(8px, 12px, 0) rotate(3deg);
          }
          70% {
            transform: translate3d(-6px, -10px, 0) rotate(-2deg);
          }
        }

        @keyframes float-tailwind {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          30% {
            transform: translate3d(-7px, -13px, 0) rotate(3deg);
          }
          65% {
            transform: translate3d(6px, 10px, 0) rotate(-2deg);
          }
        }

        @keyframes float-api {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          40% {
            transform: translate3d(7px, 14px, 0) rotate(-3deg);
          }
          75% {
            transform: translate3d(-5px, -9px, 0) rotate(2deg);
          }
        }

        @keyframes react-spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-float-code {
          animation: float-code 6.5s ease-in-out infinite;
        }

        .animate-float-react {
          animation: float-react 7.2s ease-in-out infinite;
        }

        .animate-float-tailwind {
          animation: float-tailwind 6.8s ease-in-out infinite;
        }

        .animate-float-api {
          animation: float-api 5.8s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: react-spin-slow 22s linear infinite;
        }
      `}</style>

      {/* ================= FLOATING TECH ICONS ================= */}
      <div className="absolute inset-0 max-w-7xl mx-auto pointer-events-none z-20">
        
        {/* 1. TOP-LEFT: Code </ > */}
        <div
          className="absolute pointer-events-auto transition-transform duration-300 ease-out"
          style={{
            top: '22%',
            left: '8%',
            transform: `translate3d(${mouseOffset.x * 22}px, ${mouseOffset.y * 18}px, 0)`,
          }}
        >
          <div className="animate-float-code">
            <div
              data-cursor="pointer"
              title="Clean & Scalable Code"
              className={`group flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isDarkMode
                  ? 'bg-graphite border-cloud/10 text-cloud hover:border-orange/60 hover:text-orange'
                  : 'bg-cloud border-graphite/10 text-graphite hover:border-orange/60 hover:text-orange shadow-xs'
              } hover:scale-110 active:scale-95 backdrop-blur-md`}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 transition-transform duration-300 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="7 8 3 12 7 16" />
                <polyline points="17 8 21 12 17 16" />
                <line x1="14" y1="4" x2="10" y2="20" />
              </svg>
            </div>
          </div>
        </div>

        {/* 2. BOTTOM-LEFT: React Logo */}
        <div
          className="absolute pointer-events-auto transition-transform duration-300 ease-out"
          style={{
            bottom: '26%',
            left: '4%',
            transform: `translate3d(${mouseOffset.x * -20}px, ${mouseOffset.y * 22}px, 0)`,
          }}
        >
          <div className="animate-float-react">
            <div
              data-cursor="pointer"
              title="React 19 & Next-Gen SPAs"
              className={`group flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isDarkMode
                  ? 'bg-graphite border-cloud/10 text-cloud hover:border-orange/60 hover:text-orange'
                  : 'bg-cloud border-graphite/10 text-graphite hover:border-orange/60 hover:text-orange shadow-xs'
              } hover:scale-110 active:scale-95 backdrop-blur-md`}
            >
              <div className="animate-spin-slow flex items-center justify-center">
                <svg
                  viewBox="-11.5 -10.23174 23 20.46348"
                  className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                >
                  <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                  <g stroke="currentColor" strokeWidth="1.2" fill="none">
                    <ellipse rx="11" ry="4.2" />
                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* 3. TOP-RIGHT: Tailwind CSS */}
        <div
          className="absolute pointer-events-auto transition-transform duration-300 ease-out"
          style={{
            top: '26%',
            right: '9%',
            transform: `translate3d(${mouseOffset.x * 24}px, ${mouseOffset.y * -20}px, 0)`,
          }}
        >
          <div className="animate-float-tailwind">
            <div
              data-cursor="pointer"
              title="Tailwind CSS UI Architecture"
              className={`group flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isDarkMode
                  ? 'bg-graphite border-cloud/10 text-cloud hover:border-orange/60 hover:text-orange'
                  : 'bg-cloud border-graphite/10 text-graphite hover:border-orange/60 hover:text-orange shadow-xs'
              } hover:scale-110 active:scale-95 backdrop-blur-md`}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-8 h-8 transition-transform duration-300 group-hover:scale-110 fill-current"
                aria-hidden="true"
              >
                <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C7.666,17.818,9.027,19.2,12.001,19.2c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
              </svg>
            </div>
          </div>
        </div>

        {/* 4. BOTTOM-RIGHT: API Badge */}
        <div
          className="absolute pointer-events-auto transition-transform duration-300 ease-out"
          style={{
            bottom: '28%',
            right: '5%',
            transform: `translate3d(${mouseOffset.x * -24}px, ${mouseOffset.y * -18}px, 0)`,
          }}
        >
          <div className="animate-float-api">
            <div
              data-cursor="pointer"
              title="RESTful APIs & Modern Web Integration"
              className={`group flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isDarkMode
                  ? 'bg-graphite border-cloud/10 text-cloud hover:border-orange/60 hover:text-orange'
                  : 'bg-cloud border-graphite/10 text-graphite hover:border-orange/60 hover:text-orange shadow-xs'
              } hover:scale-110 active:scale-95 backdrop-blur-md`}
            >
              <span className="font-extrabold text-base md:text-lg tracking-wider transition-transform duration-300 group-hover:scale-110 select-none">
                API
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* ================= SUBTLE ENGINEERING GRID TEXTURE ================= */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${isDarkMode ? 'rgba(242, 244, 241, 0.08)' : 'rgba(28, 29, 32, 0.08)'} 1px, transparent 1px),
            linear-gradient(to bottom, ${isDarkMode ? 'rgba(242, 244, 241, 0.08)' : 'rgba(28, 29, 32, 0.08)'} 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, #000 60%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, #000 60%, transparent 100%)',
        }}
      />

      {/* ================= MAIN HERO CONTENT ================= */}
      <div className="max-w-4xl mx-auto px-6 text-center z-10 relative">
        <div className="space-y-6 md:space-y-7">
          
          {/* Brand Overline & Status Badge */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 flex-wrap">
            <span className="text-xs sm:text-sm font-bold tracking-[0.24em] uppercase text-graphite dark:text-cloud">
              Tala Abusheha
            </span>
            <span className="text-graphite/30 dark:text-cloud/30 hidden sm:inline">•</span>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-xs font-semibold backdrop-blur-md transition-all ${
                isDarkMode
                  ? 'bg-cloud/[0.08] border-cloud/10 text-cloud'
                  : 'bg-graphite/[0.07] border-graphite/10 text-graphite'
              }`}
            >
              <span>New look<span className="text-orange font-bold">.</span> Same code.</span>
            </div>
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-xs font-semibold backdrop-blur-md transition-all ${
                isDarkMode
                  ? 'bg-cloud/[0.08] border-cloud/10 text-cloud'
                  : 'bg-graphite/[0.07] border-graphite/10 text-graphite'
              }`}
            >
              <span>🇵🇸</span>
              <span>Based in Palestine</span>
            </div>
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1 border rounded-full text-xs font-medium shadow-xs backdrop-blur-md transition-all duration-300 ${
                isDarkMode
                  ? 'bg-cloud/[0.08] border-cloud/10 text-cloud'
                  : 'bg-graphite/[0.07] border-graphite/10 text-graphite'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange"></span>
              </span>
              Available for new Front-End roles
            </div>
          </div>

          {/* Main Headline */}
          <h1
            className={`text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-black tracking-tight leading-[1.08] transition-colors duration-300 select-none ${
              isDarkMode ? 'text-cloud' : 'text-graphite'
            }`}
          >
            <span className="sr-only">تالة ابوشيحة (Tala Abusheha) — أفضل مبرمجة ومطورة رياكت (React) وواجهات أمامية في فلسطين: </span>
            React Front-End Developer<span className="text-orange">.</span>
          </h1>

          {/* Bio Description / Tagline */}
          <div className="space-y-3">
            <p
              className={`text-lg sm:text-xl md:text-2xl font-bold tracking-tight transition-colors duration-300 ${
                isDarkMode ? 'text-cloud/90' : 'text-graphite/90'
              }`}
            >
              Web apps that solve real problems
            </p>
            <div className="pt-1">
              <div
                className={`inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 py-1.5 rounded-full border shadow-xs backdrop-blur-md text-xs sm:text-sm font-semibold tracking-wide transition-all ${
                  isDarkMode
                    ? 'bg-graphite border-cloud/10 text-cloud'
                    : 'bg-cloud border-graphite/10 text-graphite'
                }`}
              >
                <span>React</span>
                <span className="text-orange font-bold select-none">/</span>
                <span>Tailwind CSS</span>
                <span className="text-orange font-bold select-none">/</span>
                <span>Supabase</span>
                <span className="text-orange font-bold select-none">/</span>
                <span>REST APIs</span>
              </div>
            </div>
          </div>

          {/* Official Avatar Illustration & Code Window Card matching Brand Poster */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-6 max-w-2xl mx-auto">
            {/* The Approved Personal Illustration Avatar */}
            <div className="relative group flex-shrink-0">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl border p-2.5 shadow-md transition-all duration-300 hover:scale-105 bg-cloud border-graphite/10 dark:bg-graphite dark:border-cloud/10">
                <img
                  src={logo}
                  alt="Tala Abusheha - React Front-End Developer"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            </div>

            {/* Code Window Card matching the brand design */}
            <div className="w-full max-w-sm sm:max-w-md relative group">
              {/* Vivid Orange Accent Circle from the Brand Poster */}
              <div className="absolute -bottom-3 -right-3 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-orange opacity-80 blur-[2px] transition-transform duration-500 group-hover:scale-110 -z-0" />
              
              <div
                className="rounded-2xl border text-left p-4 sm:p-5 font-mono shadow-xs backdrop-blur-md transition-all duration-300 bg-graphite border-cloud/10 text-cloud relative z-10"
              >
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-cloud/10 text-xs text-cloud/70">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-cloud"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-cloud/40"></span>
                  </div>
                  <span className="text-cloud/60 text-[11px]">tala.js</span>
                </div>
                <div className="text-xs sm:text-sm leading-relaxed space-y-0.5">
                  <div>
                    <span className="text-orange font-bold">const</span>{' '}
                    <span className="text-cloud font-semibold">tala</span> = {'{'}
                  </div>
                  <div className="pl-4">
                    <span className="text-cloud/70">role:</span>{' '}
                    <span className="text-cloud">'Front-End Dev'</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-cloud/70">stack:</span> [
                    <span className="text-cloud">'React'</span>,{' '}
                    <span className="text-cloud">'Supabase'</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-cloud/70">builds:</span>{' '}
                    <span className="text-cloud">'real solutions'</span>,
                  </div>
                  <div>{'};'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="flex gap-3.5 justify-center flex-wrap pt-2">
            {/* Direct LinkedIn Link (Primary Button: Orange background with graphite text) */}
            <a
              href={SOCIAL_LINKS.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="px-6 py-3 bg-orange hover:opacity-90 text-graphite font-bold text-sm sm:text-base rounded-xl shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5"
            >
              <FaLinkedin className="text-lg text-graphite" />
              <span>LinkedIn Profile</span>
            </a>

            {/* Direct GitHub Link */}
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className={`px-6 py-3 border font-semibold text-sm sm:text-base rounded-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5 shadow-xs ${
                isDarkMode
                  ? 'bg-cloud/[0.08] hover:bg-cloud/[0.14] border-cloud/10 text-cloud'
                  : 'bg-graphite/[0.06] hover:bg-graphite/[0.1] border-graphite/10 text-graphite'
              }`}
            >
              <FaGithub className="text-lg text-orange" />
              <span>GitHub Repos</span>
            </a>

            {/* View / Download CV Button */}
            <a
              href="#contact"
              data-cursor="pointer"
              className={`px-6 py-3 border font-semibold text-sm sm:text-base rounded-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5 shadow-xs ${
                isDarkMode
                  ? 'bg-cloud/[0.08] hover:bg-cloud/[0.14] border-cloud/10 text-cloud'
                  : 'bg-graphite/[0.06] hover:bg-graphite/[0.1] border-graphite/10 text-graphite'
              }`}
            >
              <FileText className="w-4 h-4 text-orange" />
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Bouncing Scroll Indicator */}
          <div className="pt-10 sm:pt-14">
            <a
              href="#about"
              aria-label="Scroll down to About section"
              data-cursor="pointer"
              className={`inline-block transition-colors animate-bounce ${
                isDarkMode ? 'text-cloud/50 hover:text-orange' : 'text-graphite/50 hover:text-orange'
              }`}
            >
              <svg
                className="w-5 h-5 mx-auto"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
