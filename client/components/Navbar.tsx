import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-foreground focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border" role="navigation" aria-label="Main navigation">
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-3 cursor-pointer"
              aria-label="biprod - Home"
            >
              <img
                src="/logo.png"
                alt="biprod logo"
                className="h-10 w-auto"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                biprod
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground hover:text-accent transition-colors"
                aria-label="Navigate to About section"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-foreground hover:text-accent transition-colors"
                aria-label="Navigate to Services section"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-foreground hover:text-accent transition-colors"
                aria-label="Navigate to Portfolio section"
              >
                Portfolio
              </button>
              <Link
                to="/blog"
                className="text-foreground hover:text-accent transition-colors"
                aria-label="Go to Blog"
              >
                Blog
              </Link>
              <Link
                to="/resume"
                className="text-foreground hover:text-accent transition-colors"
                aria-label="View Resume"
              >
                Resume
              </Link>
              <ThemeToggle />
              <button
                onClick={() => scrollToSection("contact")}
                className="btn-primary"
                aria-label="Navigate to Contact section"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div
              id="mobile-menu"
              className="md:hidden border-t border-border py-4 space-y-4"
              role="menu"
            >
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left text-foreground hover:text-accent transition-colors py-2"
                role="menuitem"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left text-foreground hover:text-accent transition-colors py-2"
                role="menuitem"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="block w-full text-left text-foreground hover:text-accent transition-colors py-2"
                role="menuitem"
              >
                Portfolio
              </button>
              <Link
                to="/blog"
                className="block w-full text-left text-foreground hover:text-accent transition-colors py-2"
                role="menuitem"
              >
                Blog
              </Link>
              <button
                onClick={() => scrollToSection("contact")}
                className="btn-primary w-full"
                role="menuitem"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
