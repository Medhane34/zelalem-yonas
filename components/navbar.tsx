// components/navbar.tsx - CUSTOM TAILWIND DROPDOWN
"use client";

import { useState, useRef, useEffect } from "react";
import NextLink from "next/link";
import clsx from "clsx";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import { Logo } from "@/components/icons";

export const Navbar = () => {
  const [isPracticeAreasOpen, setIsPracticeAreasOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobilePracticeAreasOpen, setIsMobilePracticeAreasOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Updated navigation items
  const navItems = [
    { label: "Home", href: "/" }, 
    { 
      label: "Practice Areas", 
      href: "/practice-areas",
      hasDropdown: true 
    },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  // Practice Areas Dropdown Items
  // Updated practiceAreas array (for navbar/services dropdown)
const practiceAreas = [
  { label: "Criminal Law", description: "Comprehensive criminal defense services for clients accused of offenses under Ethiopian law.", href: "/services/criminal-law" },
  { label: "Construction Law", description: "Legal support for construction contracts, disputes, and compliance in Ethiopia.", href: "/services/construction-law" },
  { label: "Litigation & Arbitration", description: "Expert litigation and arbitration services for business and individual disputes.", href: "/services/litigation-arbitration" },
  { label: "Labour Law", description: "Comprehensive labour law services for employers and employees in Ethiopia.", href: "/services/labour-law" },
  { label: "Investment Law", description: "Legal support for foreign direct investment and joint ventures in Ethiopia.", href: "/services/investment-law" },
  { label: "Property Taxes", description: "Expert property tax appeals and optimization for Ethiopian property owners.", href: "/services/property-taxes" },
  { label: "Family Law", description: "Sensitive family law services including divorce, custody, and adoption in Ethiopia.", href: "/services/family-law" },
  { label: "Succession Case", description: "Expert handling of inheritance disputes and succession planning in Ethiopia.", href: "/services/succession-case" },
]; 
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          triggerRef.current && !triggerRef.current.contains(event.target as Node)) {
        setIsPracticeAreasOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const togglePracticeAreas = () => {
    setIsPracticeAreasOpen(!isPracticeAreasOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleMobilePracticeAreas = () => {
    setIsMobilePracticeAreasOpen(!isMobilePracticeAreasOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* LEFT: Logo */}
          <div className="flex-shrink-0">
            <NextLink href="/" className="flex items-center gap-3">
              <Logo />
              <div className="flex flex-col">
                <p className="font-bold text-lg text-gray-900 dark:text-white leading-tight">
                  Zelalem & Yonas
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">
                  Law Office
                </p>
              </div>
            </NextLink>
          </div>

          {/* CENTER: Desktop Navigation */}
          <div className="hidden lg:flex flex-1 justify-center">
            <div className="flex gap-8">
              {navItems.map((item) => (
                <div key={item.href} className="relative">
                  {item.hasDropdown ? (
                    <>
                      <button
                        ref={triggerRef}
                        onClick={togglePracticeAreas}
                        className={clsx(
                          "inline-flex items-center gap-1 text-gray-700 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 font-medium text-base px-3 py-2 transition-colors",
                          isPracticeAreasOpen && "text-brand-600 dark:text-brand-400"
                        )}
                      >
                        {item.label}
                        <svg 
                          className={`w-4 h-4 transition-transform ${isPracticeAreasOpen ? 'rotate-180' : ''}`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {/* Full Width Dropdown */}
                      {isPracticeAreasOpen && (
                        <div 
                          ref={dropdownRef}
                          className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-screen max-w-6xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                        >
                          <div className="p-8">
                            <div className="grid grid-cols-3 gap-6">
                              {practiceAreas.map((area) => (
                                <NextLink
                                  key={area.href}
                                  href={area.href}
                                  className="group block p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-300 dark:hover:border-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all duration-200"
                                  onClick={() => setIsPracticeAreasOpen(false)}
                                >
                                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors mb-2">
                                    {area.label}
                                  </h3>
                                  <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {area.description}
                                  </p>
                                </NextLink>
                              ))}
                            </div>
                            
                            {/* View All CTA */}
                            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                              <NextLink
                                href="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-semibold"
                                onClick={() => setIsPracticeAreasOpen(false)}
                              >
                                Book a Consultation
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </NextLink>
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <NextLink
                      href={item.href}
                      className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 font-medium text-base px-3 py-2 transition-colors"
                    >
                      {item.label}
                    </NextLink>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Theme Switch & Mobile Menu */}
          <div className="flex items-center gap-4">
            <ThemeSwitch />
            
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-2xl border border-gray-200 dark:border-gray-700 mt-2 p-4 shadow-2xl">
            <div className="space-y-1">
              {navItems.map((item) => (
                <div key={item.href}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={toggleMobilePracticeAreas}
                        className="flex items-center justify-between w-full py-3 px-4 text-gray-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-lg font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <span>{item.label}</span>
                        <svg 
                          className={`w-5 h-5 transition-transform ${isMobilePracticeAreasOpen ? 'rotate-180' : ''}`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      {isMobilePracticeAreasOpen && (
                        <div className="mt-2 ml-4 space-y-2">
                          {practiceAreas.map((area) => (
                            <NextLink
                              key={area.href}
                              href={area.href}
                              className="block py-3 px-4 text-gray-700 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                              onClick={() => {
                                setIsMobilePracticeAreasOpen(false);
                                setIsMobileMenuOpen(false);
                              }}
                            >
                              <div>
                                <div className="font-semibold">{area.label}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                  {area.description}
                                </div>
                              </div>
                            </NextLink>
                          ))}
                          
                          {/* Mobile View All */}
                          <NextLink
                            href="/practice-areas"
                            className="block py-3 px-4 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-center font-semibold mt-4"
                            onClick={() => {
                              setIsMobilePracticeAreasOpen(false);
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            View All Practice Areas
                          </NextLink>
                        </div>
                      )}
                    </div>
                  ) : (
                    <NextLink
                      href={item.href}
                      className="block py-3 px-4 text-gray-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-lg font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </NextLink>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};