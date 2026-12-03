// components/organisms/faq/FAQAccordion.tsx
"use client";

import AccentHeading from "@/components/atoms/AccentHeading";
import MainHeadline from "@/components/atoms/MainHeadline";
import { FAQCategoryAccordion } from "@/components/molecules/faq/FAQCategoryAccordion";
import { useState, useEffect } from "react";

export const FAQAccordion = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const faqData = [
    {
      id: "general",
      title: "General Questions",
      description: "Common questions about consultations, communication, and our services",
      questions: [
        {
          id: 1,
          question: "What should I bring to my first consultation?",
          answer: "For your first consultation, please bring any relevant documents related to your case. This includes contracts, correspondence, court documents, identification, financial records if applicable, and a list of questions you'd like to discuss. Having these materials helps us provide the most accurate legal advice and understand your situation completely.",
          tags: ["consultation", "preparation"]
        },
        {
          id: 2,
          question: "How quickly will you respond to my inquiry?",
          answer: "We respond to all inquiries within 24 hours during business days (Monday-Friday). For urgent matters, please call our main office line at (555) 123-4567 where you can reach our on-call attorney for immediate assistance. We pride ourselves on prompt communication and keeping our clients informed.",
          tags: ["communication", "response-time"]
        },
        {
          id: 3,
          question: "Do you offer emergency legal services?",
          answer: "Yes, we provide emergency legal services for time-sensitive matters including restraining orders, emergency custody situations, urgent business litigation needs, and other critical legal issues. Our emergency line is available 24/7 for genuine emergencies. Contact us immediately if you require urgent legal assistance.",
          tags: ["emergency", "availability"]
        },
        {
          id: 4,
          question: "What are your office hours?",
          answer: "Our standard office hours are Monday through Friday, 9:00 AM to 6:00 PM. We offer extended hours by appointment and are available for emergency situations outside these hours. Virtual consultations are also available for your convenience.",
          tags: ["hours", "availability"]
        }
      ]
    },
    {
      id: "fees",
      title: "Fees & Billing",
      description: "Understanding our fee structure, payment options, and billing practices",
      questions: [
        {
          id: 5,
          question: "Do you offer free initial consultations?",
          answer: "Yes, we offer a complimentary 30-minute initial consultation to discuss your case and determine how we can assist you. This allows us to understand your situation, provide an overview of potential legal strategies, and discuss our fee structure. There's no obligation to hire us after this initial meeting.",
          tags: ["consultation", "fees"]
        },
        {
          id: 6,
          question: "What are your billing rates and fee structure?",
          answer: "Our fees vary based on case complexity and practice area. We offer:\n• Hourly rates for ongoing representation\n• Flat fees for specific services like document review\n• Contingency fees for personal injury cases (where appropriate)\nAll fee arrangements are discussed transparently upfront with no hidden costs.",
          tags: ["billing", "rates"]
        },
        {
          id: 7,
          question: "Do you offer payment plans?",
          answer: "Yes, we understand that legal services can be a significant investment. We offer flexible payment plans tailored to your financial situation. We're committed to making quality legal representation accessible and will work with you to find a payment arrangement that fits your budget.",
          tags: ["payment", "financing"]
        }
      ]
    },
    {
      id: "process",
      title: "Case Process",
      description: "What to expect from initial consultation to case resolution",
      questions: [
        {
          id: 8,
          question: "What is the typical timeline for my type of case?",
          answer: "Case timelines vary significantly based on complexity, court schedules, and opposing party cooperation. Simple matters may resolve in weeks, while complex litigation can take months or years. During our consultation, we'll provide a realistic timeline estimate specific to your situation based on our experience with similar cases.",
          tags: ["timeline", "process"]
        },
        {
          id: 9,
          question: "How often will I receive updates about my case?",
          answer: "We provide regular monthly updates and immediate notifications for significant developments. You'll have direct access to your attorney through our client portal, email, and scheduled calls. We believe in transparent communication and keeping you informed at every stage of your case.",
          tags: ["communication", "updates"]
        },
        {
          id: 10,
          question: "Will my case go to trial?",
          answer: "Many cases settle before trial through negotiation, mediation, or alternative dispute resolution. However, we prepare every case as if it will go to trial to ensure the strongest possible position. We'll discuss the likelihood of settlement versus trial specific to your case during our strategy sessions.",
          tags: ["trial", "settlement"]
        }
      ]
    }
  ];

  // Handle accordion item toggle
  const toggleItem = (itemId: number) => {
    setOpenItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  // Auto-open first item when category becomes active
  useEffect(() => {
    if (activeCategory) {
      const category = faqData.find(cat => cat.id === activeCategory);
      if (category && category.questions.length > 0) {
        setOpenItems(new Set([category.questions[0].id]));
      }
    }
  }, [activeCategory]);

  // Listen for hash changes from category cards
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setActiveCategory(hash || null);
    };

    window.addEventListener('hashchange', handleHashChange);
    
    // Set initial active category from URL
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash) {
      setActiveCategory(initialHash);
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <section className="py-20 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16">
            <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
          Detailed Answers to Your Questions
        </AccentHeading>
           <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className="mb-2"
            >
              Expand each question below to get comprehensive answers from our legal experts.
            </MainHeadline>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            
          </p>
        </div>

        {/* Accordion Categories */}
        <div className="space-y-12">
          {faqData.map((category) => (
            <FAQCategoryAccordion
              key={category.id}
              category={category}
              isActive={activeCategory === category.id}
              openItems={openItems}
              onToggleItem={toggleItem}
            />
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              Every legal situation is unique. If you didn't find the answers you're looking for, 
              our legal team is ready to provide personalized guidance for your specific circumstances.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors">
                Contact Us Now
              </button>
              <button className="px-8 py-3 border border-brand-600 text-brand-600 dark:text-brand-400 rounded-lg font-semibold hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};