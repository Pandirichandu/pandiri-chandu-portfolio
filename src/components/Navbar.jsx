import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Data Eng", href: "#data-engineering" },
  { name: "Projects", href: "#projects" },
  { name: "DE Projects", href: "#de-projects" },
  { name: "Analytics", href: "#stats" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Active section highlighting using section IDs from hrefs
      const sectionIds = navLinks.map((link) => link.href.replace("#", ""));
      const scrollPosition = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          const absoluteTop = rect.top + window.scrollY;
          if (absoluteTop <= scrollPosition) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3.5 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-5 sm:px-6 xl:px-12 flex justify-between items-center gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="text-lg sm:text-xl font-bold tracking-tight flex items-center gap-2 z-50 shrink-0 whitespace-nowrap group"
        >
          <span className="w-2 h-2 rounded-full bg-sky-400 group-hover:scale-125 transition-transform" />
          <span className="text-zinc-100 group-hover:text-white transition-colors">
            Pandiri Chandu
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2.5 xl:gap-5">
          {navLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-xs xl:text-sm font-medium whitespace-nowrap transition-colors relative group ${
                  activeSection === sectionId
                    ? "text-sky-400"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {link.name}
                {activeSection === sectionId && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-2 left-0 right-0 h-[2px] bg-sky-400 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-gray-300 hover:text-white z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-zinc-950/95 max-h-[80vh] overflow-y-auto custom-scrollbar flex flex-col items-center py-6 gap-5 lg:hidden border-b border-zinc-800 shadow-2xl backdrop-blur-xl"
            >
              {navLinks.map((link) => {
                const sectionId = link.href.replace("#", "");
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-medium transition-colors ${
                      activeSection === sectionId
                        ? "text-sky-400 font-semibold"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
