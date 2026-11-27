import React, { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { ARSENAL_CATEGORIES, FULL_STACK_SKILLS } from '../../data/portfolioData';

export default function Skills() {
  const { isDarkMode } = useTheme();
  const [isPaused, setIsPaused] = useState(false);

  const displayFullStack = [...FULL_STACK_SKILLS, ...FULL_STACK_SKILLS];

  return (
    <section
      id="skills"
      className={`py-28 relative border-t ${
        isDarkMode ? 'bg-graphite border-cloud/10' : 'bg-cloud border-graphite/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-black tracking-tight mb-4 ${
              isDarkMode ? 'text-cloud' : 'text-graphite'
            }`}
          >
            My Technical Arsenal
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto rounded-full mb-4"></div>
          <p
            className={`text-base md:text-lg max-w-2xl mx-auto leading-relaxed ${
              isDarkMode ? 'text-cloud/70' : 'text-graphite/70'
            }`}
          >
            Two years of continuous learning, building, and shipping — here's the tech stack I work with daily.
          </p>
        </div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {ARSENAL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className={`p-7 rounded-3xl border transition-all duration-300 hover:-translate-y-1.5 ${
                isDarkMode
                  ? 'bg-graphite border-cloud/10 hover:border-cloud/25 shadow-xs'
                  : 'bg-cloud border-graphite/10 hover:border-graphite/25 shadow-xs'
              }`}
            >
              {/* Card Top */}
              <div className="flex items-center gap-3.5 mb-6">
                <div
                  className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${
                    isDarkMode
                      ? 'bg-cloud/[0.08] border-cloud/10 text-orange'
                      : 'bg-graphite/[0.07] border-graphite/10 text-orange'
                  }`}
                >
                  {cat.icon}
                </div>
                <div>
                  <h3
                    className={`text-lg font-bold ${
                      isDarkMode ? 'text-cloud' : 'text-graphite'
                    }`}
                  >
                    {cat.title}
                  </h3>
                  <p
                    className={`text-xs font-semibold ${
                      isDarkMode ? 'text-cloud/70' : 'text-graphite/70'
                    }`}
                  >
                    {cat.count}
                  </p>
                </div>
              </div>

              {/* Skills Pills */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all duration-200 hover:scale-105 ${
                      isDarkMode
                        ? 'bg-cloud/[0.08] border-cloud/10 text-cloud hover:border-cloud/25'
                        : 'bg-graphite/[0.07] border-graphite/10 text-graphite hover:border-graphite/25'
                    }`}
                  >
                    <span className="text-orange">{skill.icon}</span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Full Tech Stack Marquee Container */}
        <div
          className={`p-6 md:p-8 rounded-3xl border overflow-hidden relative ${
            isDarkMode ? 'bg-graphite border-cloud/10 shadow-xs' : 'bg-cloud border-graphite/10 shadow-xs'
          }`}
        >
          <div className="text-center mb-6">
            <span
              className={`text-xs font-bold uppercase tracking-widest ${
                isDarkMode ? 'text-cloud/70' : 'text-graphite/70'
              }`}
            >
              Full Tech Stack
            </span>
          </div>

          {/* Auto-scrolling ticker */}
          <div
            className="w-full overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <style>{`
              @keyframes scrollTech {
                0% {
                  transform: translateX(0);
                }
                100% {
                  transform: translateX(-50%);
                }
              }

              .scroll-tech-container {
                display: flex;
                gap: 1rem;
                animation: scrollTech 28s linear infinite;
                animation-play-state: running;
              }

              .scroll-tech-container.paused {
                animation-play-state: paused;
              }

              .tech-marquee-pill {
                display: inline-flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.6rem 1.25rem;
                border-radius: 9999px;
                font-size: 0.85rem;
                font-weight: 500;
                white-space: nowrap;
                cursor: pointer;
                transition: all 0.2s ease;
                flex-shrink: 0;
              }
            `}</style>

            <div className={`scroll-tech-container ${isPaused ? 'paused' : ''}`}>
              {displayFullStack.map((item, index) => (
                <div
                  key={index}
                  className={`tech-marquee-pill border ${
                    isDarkMode
                      ? 'bg-cloud/[0.08] border-cloud/10 text-cloud hover:border-orange/60'
                      : 'bg-graphite/[0.07] border-graphite/10 text-graphite hover:border-orange/60'
                  }`}
                >
                  <span className="text-orange">{item.icon}</span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
