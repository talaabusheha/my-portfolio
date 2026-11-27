import React from 'react';
import { Calendar } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { EXPERIENCES } from '../../data/portfolioData';

export default function Experience() {
  const { isDarkMode } = useTheme();

  return (
    <section
      id="experience"
      className={`py-28 relative border-t ${
        isDarkMode ? 'bg-graphite border-cloud/10' : 'bg-cloud border-graphite/10'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 ${
              isDarkMode ? 'text-cloud' : 'text-graphite'
            }`}
          >
            Experience & Journey
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto rounded-full"></div>
        </div>

        {/* Experience List */}
        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={idx}
              className={`p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                isDarkMode
                  ? 'bg-graphite border-cloud/10 hover:border-cloud/20 shadow-xs'
                  : 'bg-cloud border-graphite/10 hover:border-graphite/20 shadow-xs'
              }`}
            >
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h3
                    className={`text-lg font-bold ${
                      isDarkMode ? 'text-cloud' : 'text-graphite'
                    }`}
                  >
                    {exp.role}
                  </h3>
                  <span className="text-sm font-semibold text-graphite/90 dark:text-cloud/90">
                    {exp.company}
                  </span>
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border w-fit ${
                    isDarkMode
                      ? 'bg-cloud/[0.08] border-cloud/10 text-cloud'
                      : 'bg-graphite/[0.07] border-graphite/10 text-graphite'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5 text-orange" />
                  {exp.period}
                </div>
              </div>

              {/* Description */}
              <p
                className={`text-sm leading-relaxed mb-4 ${
                  isDarkMode ? 'text-cloud/80' : 'text-graphite/80'
                }`}
              >
                {exp.description}
              </p>

              {/* Tech Tags */}
              <div className="flex gap-2 flex-wrap">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs px-2.5 py-1 rounded-md border font-medium ${
                      isDarkMode
                        ? 'bg-cloud/[0.08] border-cloud/10 text-cloud'
                        : 'bg-graphite/[0.07] border-graphite/10 text-graphite'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
