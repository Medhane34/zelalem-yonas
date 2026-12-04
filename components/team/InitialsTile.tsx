// components/team/InitialsTile.tsx
// Used instead of a stock portrait whenever a member has no Sanity photo.
// Initials only: we never put a photo of someone else on a real profile.

export const initialsFromName = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase() || '?';

interface InitialsTileProps {
  name: string;
  /** Sizing/aspect classes from the caller (e.g. "h-32 w-32"). */
  className?: string;
  /** Text size classes from the caller. */
  textClassName?: string;
}

export const InitialsTile = ({
  name,
  className = '',
  textClassName = '',
}: InitialsTileProps) => (
  <div
    role="img"
    aria-label={`Placeholder portrait for ${name}`}
    title="Photo not available yet"
    className={`flex items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-accent-600 font-bold tracking-wide text-white select-none ${className}`}
  >
    <span className={textClassName}>{initialsFromName(name)}</span>
  </div>
);
