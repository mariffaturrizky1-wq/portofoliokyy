import { cn } from '../../utils/cn';

const SOCIAL_LOGO_MAP: Record<string, string> = {
  github: '/images/logos/github.png',
  linkedin: '/images/logos/linkedin.png',
  x: '/images/logos/x.png',
  twitter: '/images/logos/x.png',
  instagram: '/images/logos/instagram.png',
  tiktok: '/images/logos/tiktok.png',
};

interface SocialBrandLogoProps {
  label: string;
  logoUrl?: string;
  className?: string;
}

export function SocialBrandLogo({
  label,
  logoUrl,
  className,
}: SocialBrandLogoProps) {
  const key = label.trim().toLowerCase();
  const resolvedSrc = logoUrl ?? SOCIAL_LOGO_MAP[key];

  if (!resolvedSrc) {
    return null;
  }

  return (
    <img
      src={resolvedSrc}
      alt={`Logo ${label}`}
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={cn(
        'h-5 w-5 shrink-0 rounded-md object-contain select-none',
        className,
      )}
    />
  );
}

export type TechBrandName =
  | 'html'
  | 'css'
  | 'php'
  | 'react'
  | 'laravel'
  | 'codeigniter'
  | 'tailwind'
  | 'mysql'
  | 'git';

interface TechBrandLogoProps {
  brand: TechBrandName;
  className?: string;
}

/**
 * Authentic vector brand emblems for tech stack stickers, circular skill rings, & bento cards.
 */
export function TechBrandLogo({ brand, className }: TechBrandLogoProps) {
  switch (brand) {
    case 'html':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <path d="M6 4L7.8 24.4L16 27L24.2 24.4L26 4H6Z" fill="#E44D26" />
          <path d="M16 25.2L22.6 23.1L24.1 5.7H16V25.2Z" fill="#F16529" />
          <path
            d="M10.4 9.5H21.6L21.3 12.5H13.6L13.9 15.6H21L20.3 21.8L16 23.1L11.7 21.8L11.4 18.2H14.3L14.5 20L16 20.5L17.5 20L17.8 18.1H11.2L10.4 9.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <path d="M6 4L7.8 24.4L16 27L24.2 24.4L26 4H6Z" fill="#1572B6" />
          <path d="M16 25.2L22.6 23.1L24.1 5.7H16V25.2Z" fill="#33A9DC" />
          <path
            d="M10.5 9.5H21.5L21.2 12.5H15.2L15.4 15.3H20.9L20.2 21.7L16 23L11.8 21.7L11.5 18.2H14.4L14.6 20L16 20.5L17.5 20L17.8 17.8H11.3L11.1 15.1H15.2L15 12.5H10.8L10.5 9.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'php':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <ellipse cx="16" cy="16" rx="13" ry="8" fill="#777BB4" />
          <text
            x="16"
            y="18.8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.2"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case 'react':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <circle cx="16" cy="16" r="2.6" fill="#00D8FF" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            stroke="#00D8FF"
            strokeWidth="1.7"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(60 16 16)"
            stroke="#00D8FF"
            strokeWidth="1.7"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(120 16 16)"
            stroke="#00D8FF"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'laravel':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#FF2D20" />
          <text
            x="16"
            y="21.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight="900"
            fontFamily="system-ui, sans-serif"
          >
            L
          </text>
        </svg>
      );

    case 'codeigniter':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <path
            d="M17.2 4C18.5 8.2 15.1 10.6 13.4 13.4C11.5 16.4 12.8 19.6 15.2 20.5C13.9 18.2 15.6 15.9 17.6 14.5C19.8 17.1 20.4 20.2 18.4 23.2C22.8 21.8 25.5 17.4 24.4 12.6C23.7 9.6 20.6 6.4 17.2 4ZM11.5 11.4C7.8 14.2 6.5 19.1 8.8 23.2C10.4 26 13.4 27.6 16.6 27.8C12.5 26.2 10.8 22.2 12.1 18.4C10.9 16.3 10.8 13.6 11.5 11.4Z"
            fill="#EE4323"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <path
            d="M16 9C12.3 9 10 10.8 9 14.5C10.4 12.7 12 12 13.9 12.5C15 12.8 15.8 13.6 16.6 14.5C18 15.9 19.6 17.5 23 17.5C26.7 17.5 29 15.7 30 12C28.6 13.8 27 14.5 25.1 14C24 13.7 23.2 12.9 22.4 12C21 10.6 19.4 9 16 9ZM9 17.5C5.3 17.5 3 19.3 2 23C3.4 21.2 5 20.5 6.9 21C8 21.3 8.8 22.1 9.6 23C11 24.4 12.6 26 16 26C19.7 26 22 24.2 23 20.5C21.6 22.3 20 23 18.1 22.5C17 22.2 16.2 21.4 15.4 20.5C14 19.1 12.4 17.5 9 17.5Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <ellipse
            cx="16"
            cy="8"
            rx="9.5"
            ry="3.8"
            stroke="#00758F"
            strokeWidth="2"
          />
          <path
            d="M6.5 8V23.5C6.5 25.6 10.8 27.3 16 27.3C21.2 27.3 25.5 25.6 25.5 23.5V8"
            stroke="#00758F"
            strokeWidth="2"
          />
          <path
            d="M6.5 15.8C6.5 17.9 10.8 19.6 16 19.6C21.2 19.6 25.5 17.9 25.5 15.8"
            stroke="#F29111"
            strokeWidth="2"
          />
        </svg>
      );

    case 'git':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={cn('h-5 w-5 shrink-0', className)}
        >
          <rect
            x="16"
            y="3.5"
            width="17.7"
            height="17.7"
            rx="3"
            transform="rotate(45 16 3.5)"
            fill="#F05032"
          />
          <circle cx="16" cy="11.5" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="20.5" r="2" fill="#FFFFFF" />
          <circle cx="20.8" cy="16" r="2" fill="#FFFFFF" />
          <path
            d="M16 11.5V20.5M16 13L20.8 16"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
        </svg>
      );
  }
}
