import { cn } from '@/lib/cn';
import { Avatar } from './Avatar';

interface UserBadgeProps {
  name: string;
  level: number;
  title?: string;
  avatarSrc?: string;
  size?: 'sm' | 'md';
  showLevel?: boolean;
  className?: string;
}

export function UserBadge({
  name,
  level,
  title,
  avatarSrc,
  size = 'md',
  showLevel = true,
  className,
}: UserBadgeProps) {
  const avatarSize = size === 'sm' ? 'sm' : 'md';

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Avatar
        src={avatarSrc}
        name={name}
        size={avatarSize}
        level={showLevel ? level : undefined}
      />
      <div className="min-w-0">
        <p
          className={cn(
            'truncate font-semibold text-white',
            size === 'sm' ? 'text-xs' : 'text-sm',
          )}
        >
          {name}
        </p>
        {title && (
          <p
            className={cn(
              'truncate text-gray-500',
              size === 'sm' ? 'text-[10px]' : 'text-xs',
            )}
          >
            {title}
          </p>
        )}
      </div>
    </div>
  );
}
