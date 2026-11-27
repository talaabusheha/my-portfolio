import React from 'react';
import { FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa';
import { MdMarkEmailUnread } from 'react-icons/md';
import { useTheme } from '../../hooks/useTheme';
import { ABOUT_STATS, SOCIAL_LINKS, logo } from '../../data/portfolioData';

export default function About() {
  const { isDarkMode } = useTheme();

  return (
    <section
      id="about"
      className={`py-28 relative border-t ${
        isDarkMode
          ? 'bg-graphite border-cloud/10'
          : 'bg-cloud border-graphite/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-[90%] m-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 ${
              isDarkMode ? 'text-cloud' : 'text-graphite'
            }`}
          >
            About Me
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Profile / Tech Illustration */}
          <div className="flex justify-center md:justify-start">
            <div className="relative">
              <div
                className={`w-64 h-64 md:w-80 md:h-80 rounded-3xl border p-4 shadow-xs overflow-hidden group transition-all duration-300 ${
                  isDarkMode
                    ? 'border-cloud/10 bg-graphite'
                    : 'border-graphite/10 bg-cloud'
                }`}
              >
                <img
                  src={logo}
                  alt="Tala Abusheha - Front-End Engineer & Co-Mentor Profile"
                  loading="lazy"
                  decoding="async"
                  width="320"
                  height="320"
                  className="w-full h-full object-contain rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Profile Information & Highlights */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                    isDarkMode
                      ? 'bg-cloud/[0.08] text-cloud border-cloud/10'
                      : 'bg-graphite/[0.07] text-graphite border-graphite/10'
                  }`}
                >
                  <span>📍</span>
                  <span>فلسطين — Palestine 🇵🇸</span>
                </span>
                <span className="text-xs font-medium text-graphite/60 dark:text-cloud/60">
                  متاحة للعمل عن بُعد حول العالم (Remote Worldwide)
                </span>
              </div>
              <h3
                className={`text-2xl md:text-3xl font-bold mb-3 ${
                  isDarkMode ? 'text-cloud' : 'text-graphite'
                }`}
              >
                Passionate Front-End Engineer & Co-Mentor
              </h3>
              <p
                className={`leading-relaxed text-base ${
                  isDarkMode ? 'text-cloud/80' : 'text-graphite/80'
                }`}
              >
                I build reliable, high-performance web applications with modern architectures. Experienced in collaborating with cross-functional teams (UI/UX designers, Frontend & Backend developers) to deliver production-ready software solutions.
              </p>
            </div>

            {/* Bilingual SEO Profile Note */}
            <div
              className={`p-4 rounded-2xl border text-sm leading-relaxed transition-all ${
                isDarkMode
                  ? 'bg-graphite border-cloud/10 text-cloud'
                  : 'bg-cloud border-graphite/10 text-graphite'
              }`}
              dir="rtl"
            >
              <p className="font-normal text-xs sm:text-sm">
                <strong className="font-bold text-orange">تالة ابوشيحة:</strong> مبرمجة ومطورة واجهات أمامية متخصصة في <strong>رياكت (React) و Next-gen SPAs</strong> من <strong>فلسطين 🇵🇸</strong>، تعمل على هندسة وتطوير تطبيقات ويب عصرية وموجهة تقنية في برنامج TAQAT لتأهيل الكفاءات البرمجية.
              </p>
            </div>

            {/* Specialized Skill Quotes */}
            <div className="space-y-3">
              <p
                className={`leading-relaxed border-l-2 border-orange pl-4 text-sm ${
                  isDarkMode ? 'text-cloud/80' : 'text-graphite/80'
                }`}
              >
                Specialized in{' '}
                <span className={`font-semibold ${isDarkMode ? 'text-cloud' : 'text-graphite'}`}>
                  React.js & modern ecosystems
                </span>
                , with strong mastery of Tailwind CSS, Vite, Supabase, and REST API integration.
              </p>

              <p
                className={`leading-relaxed border-l-2 border-orange pl-4 text-sm ${
                  isDarkMode ? 'text-cloud/80' : 'text-graphite/80'
                }`}
              >
                Proven track record in building real-world software, mentoring emerging tech talents at{' '}
                <span className="font-semibold text-orange">TAQAT</span>, and solving real operational bottlenecks through code.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 py-3">
              {ABOUT_STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className={`p-4 border rounded-xl text-center transition-all ${
                    isDarkMode
                      ? 'bg-graphite border-cloud/10'
                      : 'bg-cloud border-graphite/10 shadow-xs'
                  }`}
                >
                  <div
                    className={`text-2xl font-bold ${
                      isDarkMode ? 'text-cloud' : 'text-graphite'
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div
                    className={`text-xs mt-1 ${
                      isDarkMode ? 'text-cloud/70' : 'text-graphite/70'
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="hidden md:flex gap-3 pt-2">
              <a
                href={SOCIAL_LINKS.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-all ${
                  isDarkMode
                    ? 'bg-graphite border-cloud/10 text-cloud/70 hover:text-orange hover:border-orange/40'
                    : 'bg-cloud border-graphite/10 text-graphite/70 hover:text-orange hover:border-orange/40 shadow-xs'
                }`}
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-lg" />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-all ${
                  isDarkMode
                    ? 'bg-graphite border-cloud/10 text-cloud/70 hover:text-orange hover:border-orange/40'
                    : 'bg-cloud border-graphite/10 text-graphite/70 hover:text-orange hover:border-orange/40 shadow-xs'
                }`}
                aria-label="GitHub"
              >
                <FaGithub className="text-lg" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-all ${
                  isDarkMode
                    ? 'bg-graphite border-cloud/10 text-cloud/70 hover:text-orange hover:border-orange/40'
                    : 'bg-cloud border-graphite/10 text-graphite/70 hover:text-orange hover:border-orange/40 shadow-xs'
                }`}
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-lg" />
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-all ${
                  isDarkMode
                    ? 'bg-graphite border-cloud/10 text-cloud/70 hover:text-orange hover:border-orange/40'
                    : 'bg-cloud border-graphite/10 text-graphite/70 hover:text-orange hover:border-orange/40 shadow-xs'
                }`}
                aria-label="Email"
              >
                <MdMarkEmailUnread className="text-lg" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
