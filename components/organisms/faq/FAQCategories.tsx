// components/organisms/faq/FAQCategories.tsx
"use client";

import { useState, useEffect } from "react";
import { FAQCategoryCard } from "@/components/molecules/faq/FAQCategoryCard";

export const FAQCategories = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  
  const categories = [
    {
      id: "general",
      title: "General Questions",
      description: "First meetings, communication, availability, and basic information",
      icon: "QuestionMarkCircleIcon",
      questionCount: 8,
      featuredQuestions: [
        "What should I bring to my first consultation?",
        "How quickly will you respond to my inquiry?",
        "Do you offer emergency legal services?"
      ],
      color: "brand" as const
    },
    {
      id: "fees",
      title: "Fees & Billing", 
      description: "Consultation fees, payment plans, billing structure, and costs",
      icon: "CurrencyDollarIcon",
      questionCount: 6,
      featuredQuestions: [
        "Do you offer free initial consultations?",
        "What are your billing rates?",
        "Do you offer payment plans?"
      ],
      color: "accent" as const
    },
    {
      id: "process",
      title: "Case Process",
      description: "Timelines, updates, court procedures, and what to expect",
      icon: "ClipboardDocumentListIcon",
      questionCount: 7,
      featuredQuestions: [
        "What is the typical timeline for my case?",
        "How often will I receive updates?",
        "Will my case go to trial?"
      ],
      color: "brand" as const
    }
  ];

  // Handle smooth scroll and URL update
  const handleExploreMore = (categoryId: string) => {
    setActiveCategory(categoryId);
    
    // Update URL hash
    window.history.pushState(null, '', `#${categoryId}`);
    
    // Smooth scroll to target section
    const targetSection = document.getElementById(categoryId);
    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 100; // Offset for sticky header
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // Set active category based on URL hash on mount
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && categories.some(cat => cat.id === hash)) {
      setActiveCategory(hash);
    }
  }, []);

  // Listen for hash changes (browser back/forward)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setActiveCategory(hash || null);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Find answers organized by topic to quickly get the information you need about our legal services.
          </p>
        </div>

        {/* 3-Grid Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <FAQCategoryCard
              key={category.id}
              category={category}
              index={index}
              isActive={activeCategory === category.id}
              onExploreMore={handleExploreMore}
            />
          ))}
        </div>

        {/* Active Category Indicator (Visual Feedback) */}
        {activeCategory && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100 dark:bg-brand-900/30 rounded-full">
              <div className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-brand-700 dark:text-brand-300">
                Viewing <strong>{categories.find(c => c.id === activeCategory)?.title}</strong> questions
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};