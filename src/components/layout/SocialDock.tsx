import {
  AtSign,
  Code2,
  Globe,
  Mail,
  MessageSquare,
  Share2,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { contactInfo } from '../../data/contact';

function getSocialIcon(label: string): ReactNode {
  const lower = label.toLowerCase();
  if (lower.includes('github')) {
    return <Code2 aria-hidden="true" className="h-4 w-4 shrink-0" />;
  }
  if (lower.includes('linkedin')) {
    return <Globe aria-hidden="true" className="h-4 w-4 shrink-0" />;
  }
  if (lower.includes('instagram')) {
    return <Share2 aria-hidden="true" className="h-4 w-4 shrink-0" />;
  }
  if (lower.includes('tiktok')) {
    return <MessageSquare aria-hidden="true" className="h-4 w-4 shrink-0" />;
  }
  return <AtSign aria-hidden="true" className="h-4 w-4 shrink-0" />;
}

/**
 * Repositioned Right-Edge Floating Social Pill Dock powered by `motion/react`:
 * Anchored on the right edge and expands leftward on hover/focus so the left editorial margin stays open.
 */
export function SocialDock() {
  const shouldReduceMotion = useReducedMotion();

  const items = [
    ...contactInfo.socialLinks.map((social, idx) => ({
      label: social.label,
      href: social.url,
      external: true,
      icon: getSocialIcon(social.label),
      tone: idx % 2 === 1 ? ('amber' as const) : ('emerald' as const),
    })),
    {
      label: 'Email',
      href: `mailto:${contactInfo.email}`,
      external: false,
      icon: <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />,
      tone: 'amber' as const,
    },
  ];

  return (
    <aside
      aria-label="Tautan cepat sosial media"
      className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {items.map((item, idx) => {
        const isAmber = item.tone === 'amber';
        return (
          <motion.a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 20 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: shouldReduceMotion ? 0 : 0.15 + idx * 0.05,
              type: 'spring',
              stiffness: 260,
              damping: 22,
            }}
            className={`group flex h-11 w-11 flex-row-reverse items-center justify-start overflow-hidden rounded-2xl border shadow-lg transition-all duration-300 ease-out hover:w-36 focus-visible:w-36 ${
              isAmber
                ? 'border-blueprint-ink/20 bg-lime text-blueprint-ink'
                : 'border-white/25 bg-blueprint-ink/90 text-white backdrop-blur-md'
            }`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center">
              {item.icon}
            </span>
            <span className="pr-3 text-xs font-bold whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              {item.label}
            </span>
          </motion.a>
        );
      })}
    </aside>
  );
}
