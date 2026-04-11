import { cn } from '@/lib/cn';

const sizeMap = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80,
} as const;

const sizePx: Record<keyof typeof sizeMap, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
};

const ACCENT_COLORS = [
  'bg-cyan-600',
  'bg-emerald-600',
  'bg-rose-600',
  'bg-violet-600',
  'bg-amber-600',
  'bg-sky-600',
  'bg-fuchsia-600',
  'bg-teal-600',
] as const;

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0][0]?.toUpperCase() ?? '?';
  return (words[0][0] + words[1][0]).toUpperCase();
}

export type AvatarSize = keyof typeof sizeMap;

interface AvatarProps {
  src?: string;
  name: string;
  size?: AvatarSize;
  online?: boolean;
  premium?: boolean;
  level?: number;
  className?: string;
}

export function Avatar({
  src,
  name,
  size = 'md',
  online,
  premium,
  level,
  className,
}: AvatarProps) {
  const initials = getInitials(name);
  const colorIdx = hashName(name) % ACCENT_COLORS.length;
  const bgColor = ACCENT_COLORS[colorIdx];

  const indicatorSize: Record<AvatarSize, string> = {
    xs: 'h-1.5 w-1.5 border',
    sm: 'h-2 w-2 border',
    md: 'h-2.5 w-2.5 border-2',
    lg: 'h-3 w-3 border-2',
    xl: 'h-4 w-4 border-2',
  };

  const levelBadgeSize: Record<AvatarSize, string> = {
    xs: 'h-3 w-3 text-[7px] -top-0.5 -right-0.5',
    sm: 'h-4 w-4 text-[8px] -top-0.5 -right-0.5',
    md: 'h-5 w-5 text-[9px] -top-1 -right-1',
    lg: 'h-6 w-6 text-[10px] -top-1 -right-1',
    xl: 'h-7 w-7 text-xs -top-1 -right-1',
  };

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      {/* Avatar circle */}
      <div
        className={cn(
          'relative flex items-center justify-center rounded-full overflow-hidden font-semibold text-white select-none',
          sizePx[size],
          premium && 'ring-2 ring-amber-400/70',
          !src && bgColor,
        )}
      >
        {src ? (
          <img
            src={src}
            alt={name}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      {/* Online indicator (bottom-right) */}
      {online && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full bg-emerald-400 border-[#0a0a0f]',
            indicatorSize[size],
          )}
        />
      )}

      {/* Level badge (top-right) */}
      {level != null && (
        <span
          className={cn(
            'absolute flex items-center justify-center rounded-full bg-cyan-500 font-bold text-white leading-none',
            levelBadgeSize[size],
          )}
        >
          {level}
        </span>
      )}
    </div>
  );
}
