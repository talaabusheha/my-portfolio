import { useTheme } from './hooks/useTheme';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';

export default function Portfolio() {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-orange/20 selection:text-graphite dark:selection:text-cloud ${
        isDarkMode ? 'bg-graphite text-cloud' : 'bg-cloud text-graphite'
      }`}
    >
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: ${isDarkMode ? '#151618' : '#E8EAE6'};
        }

        ::-webkit-scrollbar-thumb {
          background: ${isDarkMode ? '#2C2D32' : '#D1D3CE'};
          border-radius: 9999px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: ${isDarkMode ? '#3F4047' : '#B8BAB4'};
        }
      `}</style>

      {/* Navigation Bar */}
      <Header />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
