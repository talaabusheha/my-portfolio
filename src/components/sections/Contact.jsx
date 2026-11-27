import React, { useState } from 'react';
import { FaWhatsapp, FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdMarkEmailUnread } from 'react-icons/md';
import { Copy, Check } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { SOCIAL_LINKS } from '../../data/portfolioData';

export default function Contact() {
  const { isDarkMode } = useTheme();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(SOCIAL_LINKS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="contact"
      className={`py-28 relative border-t ${
        isDarkMode
          ? 'bg-graphite border-cloud/10'
          : 'bg-cloud border-graphite/10'
      }`}
    >
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2
            className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 ${
              isDarkMode ? 'text-cloud' : 'text-graphite'
            }`}
          >
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-orange mx-auto rounded-full mb-6"></div>
          <p
            className={`text-base max-w-xl mx-auto leading-relaxed ${
              isDarkMode ? 'text-cloud/80' : 'text-graphite/80'
            }`}
          >
            Based in Palestine 🇵🇸 and working with teams worldwide. Have an open frontend role, project, or collaboration? Reach out directly via WhatsApp, Email, or LinkedIn.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {/* WhatsApp Card */}
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-4 p-5 border rounded-2xl transition-all duration-200 hover:-translate-y-0.5 shadow-xs ${
              isDarkMode
                ? 'bg-graphite border-cloud/10 hover:border-orange/40 hover:bg-cloud/[0.04]'
                : 'bg-cloud border-graphite/10 hover:border-orange/40 hover:bg-graphite/[0.03]'
            }`}
          >
            <span className="w-12 h-12 rounded-xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
              <FaWhatsapp />
            </span>
            <div className="text-left">
              <div
                className={`font-semibold text-sm ${
                  isDarkMode ? 'text-cloud' : 'text-graphite'
                }`}
              >
                WhatsApp
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  isDarkMode ? 'text-cloud/70' : 'text-graphite/70'
                }`}
              >
                +970 594828270
              </div>
            </div>
          </a>

          {/* Email with One-Click Copy */}
          <div
            onClick={handleCopyEmail}
            className={`group flex items-center justify-between p-5 border rounded-2xl transition-all duration-200 hover:-translate-y-0.5 shadow-xs cursor-pointer ${
              isDarkMode
                ? 'bg-graphite border-cloud/10 hover:border-orange/40 hover:bg-cloud/[0.04]'
                : 'bg-cloud border-graphite/10 hover:border-orange/40 hover:bg-graphite/[0.03]'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 rounded-xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                <MdMarkEmailUnread />
              </span>
              <div className="text-left">
                <div
                  className={`font-semibold text-sm ${
                    isDarkMode ? 'text-cloud' : 'text-graphite'
                  }`}
                >
                  Email Address
                </div>
                <div
                  className={`text-xs mt-0.5 ${
                    isDarkMode ? 'text-cloud/70' : 'text-graphite/70'
                  }`}
                >
                  {SOCIAL_LINKS.email}
                </div>
              </div>
            </div>
            <div
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                copiedEmail
                  ? 'bg-orange text-graphite border-orange font-bold'
                  : isDarkMode
                  ? 'bg-cloud/[0.08] text-cloud border-cloud/10 group-hover:border-cloud/30'
                  : 'bg-graphite/[0.07] text-graphite border-graphite/10 group-hover:border-graphite/30'
              }`}
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedEmail ? 'Copied!' : 'Copy'}
            </div>
          </div>

          {/* GitHub Card */}
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-4 p-5 border rounded-2xl transition-all duration-200 hover:-translate-y-0.5 shadow-xs ${
              isDarkMode
                ? 'bg-graphite border-cloud/10 hover:border-orange/40 hover:bg-cloud/[0.04]'
                : 'bg-cloud border-graphite/10 hover:border-orange/40 hover:bg-graphite/[0.03]'
            }`}
          >
            <span
              className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl group-hover:scale-105 transition-transform ${
                isDarkMode
                  ? 'bg-cloud/[0.08] border-cloud/10 text-cloud group-hover:text-orange'
                  : 'bg-graphite/[0.07] border-graphite/10 text-graphite group-hover:text-orange'
              }`}
            >
              <FaGithub />
            </span>
            <div className="text-left">
              <div
                className={`font-semibold text-sm ${
                  isDarkMode ? 'text-cloud' : 'text-graphite'
                }`}
              >
                GitHub Profile
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  isDarkMode ? 'text-cloud/70' : 'text-graphite/70'
                }`}
              >
                github.com/talaabusheha
              </div>
            </div>
          </a>

          {/* LinkedIn Card */}
          <a
            href={SOCIAL_LINKS.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-4 p-5 border rounded-2xl transition-all duration-200 hover:-translate-y-0.5 shadow-xs ${
              isDarkMode
                ? 'bg-graphite border-cloud/10 hover:border-orange/40 hover:bg-cloud/[0.04]'
                : 'bg-cloud border-graphite/10 hover:border-orange/40 hover:bg-graphite/[0.03]'
            }`}
          >
            <span className="w-12 h-12 rounded-xl bg-orange/15 border border-orange/30 text-orange flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
              <FaLinkedin />
            </span>
            <div className="text-left">
              <div
                className={`font-semibold text-sm ${
                  isDarkMode ? 'text-cloud' : 'text-graphite'
                }`}
              >
                LinkedIn Network
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  isDarkMode ? 'text-cloud/70' : 'text-graphite/70'
                }`}
              >
                linkedin.com/in/talaabusheha2832005
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
