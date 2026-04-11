import { cn } from '@/lib/cn';
import { iconPaths, type IconName } from '@/lib/icons';

const sizeMap = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 40,
} as const;

export type IconSize = keyof typeof sizeMap;

interface IconProps {
  name: IconName;
  size?: IconSize;
  color?: string;
  className?: string;
}

export function Icon({ name, size = 'md', color, className }: IconProps) {
  const path = iconPaths[name];
  const px = sizeMap[size];

  if (!path) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[Icon] Unknown icon name: "${name}"`);
    }
    return null;
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color ?? 'currentColor'}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={name}
      className={cn('shrink-0', className)}
    >
      <path d={path} />
    </svg>
  );
}
