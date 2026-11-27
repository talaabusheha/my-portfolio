import { useTheme } from '../../hooks/useTheme';

export default function ProjectCard({ image, title, badge, description, tags, link }) {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`group border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between ${
        isDarkMode
          ? 'bg-graphite border-cloud/10 hover:border-cloud/25 shadow-xs'
          : 'bg-cloud border-graphite/10 hover:border-graphite/25 shadow-xs'
      }`}
    >
      <div>
        {/* Project Thumbnail & Badge */}
        <div
          className={`w-full h-56 flex items-center justify-center overflow-hidden border-b relative ${
            isDarkMode ? 'bg-graphite border-cloud/10' : 'bg-cloud border-graphite/10'
          }`}
        >
          <img
            src={image}
            alt={`${title} - Front-End Project by Tala Abusheha`}
            loading="lazy"
            decoding="async"
            width="600"
            height="340"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          {badge && (
            <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-graphite/90 backdrop-blur-md border border-cloud/10 text-cloud text-[11px] font-semibold shadow-xs">
              {badge}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-7 space-y-3">
          <h3
            className={`text-xl font-bold transition-colors ${
              isDarkMode
                ? 'text-cloud group-hover:text-orange'
                : 'text-graphite group-hover:text-orange'
            }`}
          >
            {title}
          </h3>
          <p
            className={`text-sm leading-relaxed ${
              isDarkMode ? 'text-cloud/80' : 'text-graphite/80'
            }`}
          >
            {description}
          </p>

          {/* Tag Badges */}
          <div className="flex gap-2 flex-wrap pt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1 text-xs font-medium rounded-lg border ${
                  isDarkMode
                    ? 'bg-cloud/[0.08] text-cloud border-cloud/10'
                    : 'bg-graphite/[0.07] text-graphite border-graphite/10'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* External Project Link */}
      <div className="px-7 pb-7 pt-2">
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-semibold group/link transition-all ${
              isDarkMode
                ? 'text-cloud/90 hover:text-orange'
                : 'text-graphite/90 hover:text-orange'
            }`}
          >
            Open Project
            <span className="text-orange group-hover/link:translate-x-1 transition-transform duration-200">
              →
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
