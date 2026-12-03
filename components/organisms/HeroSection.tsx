// components/hero/HeroSection.tsx
"use client";
import { ImageAtom } from '@/components/atoms/Image';
import { SolidButton } from '@/components/atoms/Button';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  heroImage: string; // e.g. "/hero-home.jpg"
  imageAlt: string;
  ctaButtons: { text: string; href: string; variant: 'brand' | 'outline' }[];
}

export const HeroSection = ({
  title,
  subtitle,
  heroImage,
  imageAlt,
  ctaButtons,
}: HeroSectionProps) => {
  return (
    <section className="relative h-[80vh] min-h-[600px] overflow-hidden w-full -mt-10">
      {/* Background Image */}
      <ImageAtom
        src={heroImage}
        alt={imageAlt}
        fill
        className="object-cover"
        priority
        sizes="100vw"
        quality={85}
        width={0}
        height={0}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight animate-fade-in">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in animation-delay-200">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in animation-delay-400">
          {ctaButtons.map((btn) => (
            <SolidButton
              key={btn.href}
              href={btn.href}
              color={btn.variant === 'brand' ? 'brand' : 'accent'}
              variant={btn.variant}
              className="px-8 py-4 text-lg font-semibold min-w-[200px]"
            >
              {btn.text}
            </SolidButton>
          ))}
        </div>
      </div>
    </section>
  );
};