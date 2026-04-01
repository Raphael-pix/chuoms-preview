"use client";

import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { ChevronDown, Menu, X } from "lucide-react";

export interface PrivacySection {
  id: string;
  title: string;
  subsections?: { id: string; title: string }[];
}

interface PrivacySidebarProps {
  sections: PrivacySection[];
  className?: string;
}

const PrivacySidebar: React.FC<PrivacySidebarProps> = ({
  sections,
  className = "",
}) => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (!section) return;

        const element = document.getElementById(section.id);

        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:block lg:w-64 lg:shrink-0 ${className}`}>
        <div className="sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-dark dark:text-white mb-5 uppercase tracking-wide">
              Table of Contents
            </h3>

            <NavigationContent
              sections={sections}
              activeSection={activeSection}
              scrollToSection={scrollToSection}
            />
          </div>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div className="lg:hidden mb-6">
        <Button
          variant="outline"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-full justify-between px-4 py-3 border-0"
        >
          <span className="flex items-center gap-2 text-sm">
            <Menu className="h-4 w-4" />
            Table of Contents
          </span>
          {isMobileMenuOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </Button>

        {isMobileMenuOpen && (
          <div className="mt-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-lg">
            <NavigationContent
              sections={sections}
              activeSection={activeSection}
              scrollToSection={scrollToSection}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default PrivacySidebar;

interface NavigationContentProps {
  sections: PrivacySection[];
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const NavigationContent: React.FC<NavigationContentProps> = ({
  sections,
  activeSection,
  scrollToSection,
}) => {
  return (
    <nav className="space-y-1">
      {sections.map((section) => (
        <div key={section.id} className="space-y-1">
          <button
            onClick={() => scrollToSection(section.id)}
            className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all duration-200 ${
              activeSection === section.id
                ? "bg-landing-gold/10 text-landing-gold font-medium border-l-2 border-landing-gold"
                : "text-landing-text/70 hover:text-landing-text hover:bg-landing-cream/30"
            }`}
          >
            {section.title}
          </button>

          {section.subsections && (
            <div className="ml-4 pl-3 border-l border-gray-200 dark:border-gray-800 space-y-1">
              {section.subsections.map((subsection) => (
                <button
                  key={subsection.id}
                  onClick={() => scrollToSection(subsection.id)}
                  className={`w-full text-left px-2 py-1.5 rounded text-xs transition-all duration-200 ${
                    activeSection === subsection.id
                      ? "text-landing-gold font-medium"
                      : "text-landing-text/50 hover:text-landing-text/80"
                  }`}
                >
                  {subsection.title}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
};
