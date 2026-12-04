// components/organisms/ClientsSection.tsx
"use client";
import { motion } from 'framer-motion';
import { ImageAtom } from '@/components/atoms/Image';
import { fadeVariants } from '@/lib/motion';
import AccentHeading from '../atoms/AccentHeading';
import MainHeadline from '../atoms/MainHeadline';

interface Client {
  id: string;
  name: string;
  /** Omit when the logo file is not in /public yet — a placeholder tile renders instead. */
  logo?: string;
  alt: string;
  width?: number;
  rotate?: number;
}

interface ClientsSectionProps {
  clients: Client[];
}

export const ClientsSection = ({ clients }: ClientsSectionProps) => {
  return (
    <section className="py-16 md:py-24 bg-background-light dark:bg-background-dark">
      {/* Full-Width Container */}
      <div className="w-screen  px-4">
        <div className="max-w-7xl mx-auto">

          {/* Title */}
          <div className="text-center mb-16">
            <AccentHeading size="sm" gradient="linear-gradient(90deg, #4361EE 0%, #3A0CA3 100%)">
          Our Clients
        </AccentHeading>
            
             <MainHeadline 
              
              gradientStyle="partial"
              size="lg"
              className="mb-2"
            >
                            Trusted by leading companies and individuals across industries

            </MainHeadline>
            
          </div>

          {/* 4×2 Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {clients.map((client) => (
              <motion.div
                key={client.id}
                whileHover={{ scale: 1.1 }}
                className="group"
              >
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow flex items-center justify-center h-full">
                  {client.logo ? (
                    <ImageAtom
                      src={client.logo}
                      alt={client.alt}
                      width={140}
                      height={70}
                      className="object-contain w-full h-auto max-w-[140px] filter grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  ) : (
                    <div className="flex h-16 w-full max-w-[140px] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-gray-300 text-center dark:border-gray-600">
                      <span className="text-[10px] uppercase tracking-wider text-gray-400">
                        Logo placeholder
                      </span>
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                        {client.name}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};