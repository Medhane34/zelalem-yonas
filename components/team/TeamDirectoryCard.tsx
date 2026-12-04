// components/team/TeamDirectoryCard.tsx
import { ImageAtom } from "@/components/atoms/Image";
import { Link } from "@/components/atoms/Link";
import type { TeamDirectoryMember } from "@/lib/queries/team";
import { InitialsTile } from "./InitialsTile";

interface TeamDirectoryCardProps {
  member: TeamDirectoryMember;
}

export const TeamDirectoryCard = ({ member }: TeamDirectoryCardProps) => {
  const areas = (member.practiceAreas ?? [])
    .map((entry) => entry?.area)
    .filter((area): area is string => Boolean(area))
    .slice(0, 3);

  const photoUrl = member.photo?.asset?.url;

  return (
    <div className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 dark:hover:border-brand-600">
      <div className="mx-auto">
        {photoUrl ? (
          <ImageAtom
            src={photoUrl}
            alt={member.photo?.alt || `Portrait of ${member.name}`}
            width={160}
            height={160}
            className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-md dark:border-gray-700 sm:h-36 sm:w-36"
          />
        ) : (
          <InitialsTile
            name={member.name}
            className="h-32 w-32 border-4 border-white shadow-md dark:border-gray-700 sm:h-36 sm:w-36"
            textClassName="text-2xl"
          />
        )}
      </div>

      <h3 className="mt-5 text-lg font-bold text-gray-900 dark:text-white">
        {member.name.trim()}
      </h3>

      {member.position && (
        <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-400">
          {member.position.trim()}
        </p>
      )}

      {areas.length > 0 && (
        <ul className="mt-4 flex flex-wrap justify-center gap-2">
          {areas.map((area) => (
            <li
              key={area}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-200"
            >
              {area}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        {member.slug ? (
          <Link
            href={`/team/${member.slug}`}
            variant="accent"
            size="sm"
            className="font-semibold"
          >
            View profile →
          </Link>
        ) : (
          <span className="text-xs text-gray-400 dark:text-gray-500">
            Profile coming soon
          </span>
        )}
      </div>
    </div>
  );
};
