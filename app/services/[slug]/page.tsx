// app/services/[slug]/page.tsx
import { notFound } from "next/navigation";
import { services } from "@/types/services";
import { Metadata } from "next";
import {
  FAQSection,
  FeaturesSection,
  OutcomesSnapshotSection,
  OverviewSection,
  ProcessSection,
  SectionNav,
} from "@/components/service-detail";
import { HeroWithFloatingBar } from "@/components/organisms";
import { HorizontalContactForm } from "@/components/forms/HorizontalContactForm";

type Props = {
  params: Promise<{ slug: string }>; // ← ASYNC
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; // ← AWAIT
  const service = services.find((s) => s.slug === slug);

  return {
    title: service ? `${service.title} | Zelalem & Yonas Law` : "Service Not Found",
    description: service?.description,
  };
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params; // ← AWAIT HERE TOO
  const service = services.find((s) => s.slug === slug);

  if (!service) notFound();

  // Keep the in-page nav to sections that actually render.
  const navSections = [
    { id: "overview", label: "Overview" },
    ...(service.process.length > 0 ? [{ id: "process", label: "How it works" }] : []),
    ...(service.stats.length > 0 ? [{ id: "outcomes", label: "Outcomes" }] : []),
    ...(service.features.length > 0 ? [{ id: "features", label: "What we handle" }] : []),
    ...(service.faqs.length > 0 ? [{ id: "faq", label: "FAQ" }] : []),
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      <HeroWithFloatingBar hero={service.hero} />

      <SectionNav
        sections={navSections}
        contactUrl={service.hero.contactUrl ?? `/contact?service=${service.slug}`}
      />

      <div id="overview" className="scroll-mt-32">
        <OverviewSection service={service} />
      </div>

      {service.process.length > 0 && (
        <div id="process" className="scroll-mt-32">
          <ProcessSection
            service={{ process: service.process, iconName: service.iconName }}
          />
        </div>
      )}

      {service.stats.length > 0 && (
        <div id="outcomes" className="scroll-mt-32">
          <OutcomesSnapshotSection service={service} />
        </div>
      )}

      {service.features.length > 0 && (
        <div id="features" className="scroll-mt-32">
          <FeaturesSection service={service} />
        </div>
      )}

      {service.faqs.length > 0 && (
        <div id="faq" className="scroll-mt-32">
          <FAQSection service={service} />
        </div>
      )}

      <div id="contact" className="scroll-mt-32">
        <HorizontalContactForm
          title={`Ready to talk about ${service.title.toLowerCase()}?`}
          subtext={service.hero.description}
          buttonText="Schedule consultation"
          pageType={`service:${service.slug}`}
          formId={`cta-${service.slug}`}
          serviceSlug={service.slug}
          formFields={service.formFields}
        />
      </div>
    </>
  );
}
