// components/team/TeamDirectoryGrid.tsx
import type { TeamDirectoryMember } from "@/lib/queries/team";
import { TeamDirectoryCard } from "./TeamDirectoryCard";

interface TeamDirectoryGridProps {
  members: TeamDirectoryMember[];
}

export const TeamDirectoryGrid = ({ members }: TeamDirectoryGridProps) => {
  if (members.length === 0) {
    return (
      <section
        id="roster"
        className="container mx-auto max-w-4xl px-4 py-16 text-center"
      >
        <p className="text-gray-600 dark:text-gray-400">
          Attorney profiles are being added. In the meantime,{" "}
          <a
            href="/contact"
            className="font-semibold text-brand-600 underline underline-offset-4 dark:text-brand-400"
          >
            contact the office
          </a>{" "}
          and we will connect you with the right attorney.
        </p>
      </section>
    );
  }

  return (
    <section
      id="roster"
      className="bg-background-light dark:bg-background-dark"
    >
      <div className="container mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((member) => (
            <TeamDirectoryCard
              key={member._id ?? member.name}
              member={member}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
