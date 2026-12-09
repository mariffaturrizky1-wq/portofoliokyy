import {
  Compass,
  Copy,
  ExternalLink,
  FileText,
  FolderOpen,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { contactInfo } from '../../data/contact';
import { projects } from '../../data/projects';
import { useClipboard } from '../../hooks/useClipboard';
import { SocialBrandLogo } from './BrandLogo';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  subtitle: string;
  keywords: string;
  icon: ReactNode;
  onSelect: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpenResume,
}: CommandPaletteProps) {
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();
  const { copy } = useClipboard();

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateToSection = (sectionId: string) => {
    onClose();
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
      }
      window.history.pushState(null, '', `#${sectionId}`);
      return;
    }
    navigate(`/#${sectionId}`);
  };

  const commands = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = [
      {
        id: 'cmd-resume',
        group: 'Aksi Cepat HR & Kontak',
        label: 'Lihat & Cetak CV / Resume',
        subtitle: 'Pratinjau CV ATS-Ready untuk magang & freelance',
        keywords: 'cv resume pdf download cetak magang hr',
        icon: <FileText aria-hidden="true" className="h-4 w-4 text-blueprint" />,
        onSelect: () => {
          onOpenResume();
        },
      },
      {
        id: 'cmd-copy-email',
        group: 'Aksi Cepat HR & Kontak',
        label: `Salin Email (${contactInfo.email})`,
        subtitle: 'Salin alamat email langsung ke clipboard',
        keywords: 'copy email kontak gmail',
        icon: <Copy aria-hidden="true" className="h-4 w-4 text-blueprint" />,
        onSelect: () => {
          void copy(contactInfo.email);
          setFeedbackToast('Email berhasil disalin ke clipboard!');
          window.setTimeout(() => {
            setFeedbackToast(null);
            onClose();
          }, 700);
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigasi Halaman',
        label: 'Lompat ke Keahlian Teknis (Skill)',
        subtitle: 'HTML, CSS, Tailwind CSS, PHP, Laravel, & React',
        keywords: 'skill keahlian html css tailwind php laravel react',
        icon: <Compass aria-hidden="true" className="h-4 w-4 text-blueprint" />,
        onSelect: () => navigateToSection('skills'),
      },
      {
        id: 'nav-work',
        group: 'Navigasi Halaman',
        label: 'Lompat ke Galeri Proyek',
        subtitle: 'WebGIS Bengkel, PPDB Online, & Web Sekolah',
        keywords: 'karya proyek galeri work portfolio',
        icon: <Compass aria-hidden="true" className="h-4 w-4 text-blueprint" />,
        onSelect: () => navigateToSection('work'),
      },
      {
        id: 'nav-value',
        group: 'Navigasi Halaman',
        label: 'Lompat ke Keunggulan & Nilai Kerja',
        subtitle: 'Alasan memilih untuk magang & kolaborasi website',
        keywords: 'keunggulan nilai bisnis ceo hr magang freelance value',
        icon: <Compass aria-hidden="true" className="h-4 w-4 text-blueprint" />,
        onSelect: () => navigateToSection('value'),
      },
      {
        id: 'nav-about',
        group: 'Navigasi Halaman',
        label: 'Lompat ke Tentang & Keahlian',
        subtitle: 'Section 02 — Bio, Timeline Semester 1–5, & Stack',
        keywords: 'tentang bio pengalaman skill keahlian about',
        icon: <Compass aria-hidden="true" className="h-4 w-4 text-blueprint" />,
        onSelect: () => navigateToSection('about'),
      },
      {
        id: 'nav-contact',
        group: 'Navigasi Halaman',
        label: 'Lompat ke Formulir Kontak',
        subtitle: 'Section 03 — Kirim pesan kolaborasi',
        keywords: 'kontak hubungi form pesan hire',
        icon: <Compass aria-hidden="true" className="h-4 w-4 text-blueprint" />,
        onSelect: () => navigateToSection('contact'),
      },
    ];

    const liveProjectCommands: CommandItem[] = projects
      .filter((proj) => Boolean(proj.liveUrl))
      .map((proj) => ({
        id: `live-${proj.slug}`,
        group: 'Website Proyek Live',
        label: `Buka Web Live — ${proj.title}`,
        subtitle: proj.liveUrl ?? '',
        keywords: `live demo web ${proj.title} ${proj.liveUrl ?? ''}`.toLowerCase(),
        icon: (
          <ExternalLink aria-hidden="true" className="h-4 w-4 text-blueprint" />
        ),
        onSelect: () => {
          onClose();
          if (proj.liveUrl) {
            window.open(proj.liveUrl, '_blank', 'noopener,noreferrer');
          }
        },
      }));

    const projectCommands: CommandItem[] = projects.map((proj) => ({
      id: `proj-${proj.slug}`,
      group: 'Studi Kasus Proyek',
      label: `${proj.index} — ${proj.title}`,
      subtitle: `${proj.category} · ${proj.tags.join(', ')}`,
      keywords: `${proj.title} ${proj.category} ${proj.tags.join(' ')}`.toLowerCase(),
      icon: (
        <FolderOpen aria-hidden="true" className="h-4 w-4 text-blueprint" />
      ),
      onSelect: () => {
        onClose();
        navigate(`/projects/${proj.slug}`);
      },
    }));

    const socialCommands: CommandItem[] = contactInfo.socialLinks.map(
      (social) => ({
        id: `social-${social.label}`,
        group: 'Tautan Eksternal',
        label: `Buka ${social.label}`,
        subtitle: social.handle,
        keywords: `${social.label} ${social.handle} sosial`.toLowerCase(),
        icon: (
          <SocialBrandLogo
            label={social.label}
            logoUrl={social.logoUrl}
            className="h-4.5 w-4.5 rounded-sm bg-white p-0.5"
          />
        ),
        onSelect: () => {
          onClose();
          window.open(social.url, '_blank', 'noopener,noreferrer');
        },
      }),
    );

    return [
      ...navCommands,
      ...liveProjectCommands,
      ...projectCommands,
      ...socialCommands,
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copy, location.pathname, navigate, onClose, onOpenResume]);

  const filteredCommands = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return commands;
    }
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(trimmed) ||
        cmd.subtitle.toLowerCase().includes(trimmed) ||
        cmd.keywords.includes(trimmed),
    );
  }, [commands, query]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const clampedIndex =
    filteredCommands.length === 0
      ? 0
      : Math.min(activeIndex, filteredCommands.length - 1);

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (filteredCommands.length === 0) {
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(
        (prev) =>
          (prev - 1 + filteredCommands.length) % filteredCommands.length,
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const targetCmd = filteredCommands[clampedIndex];
      targetCmd?.onSelect();
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette Navigasi Cepat"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-blueprint-ink/70 backdrop-blur-sm"
          />

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -14, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10, scale: 0.98 }
            }
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-surface text-ink shadow-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <Search
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-blueprint"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                aria-label="Cari perintah atau proyek"
                placeholder="Ketik proyek, CV, email, atau bagian halaman..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Command Palette"
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-elevated text-muted transition-colors hover:text-ink"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>

            {feedbackToast ? (
              <div
                role="status"
                className="bg-lime px-5 py-2.5 text-center font-mono text-xs font-bold text-blueprint-ink"
              >
                {feedbackToast}
              </div>
            ) : null}

            {/* Results List */}
            <div className="max-h-[56vh] overflow-y-auto p-3">
              {filteredCommands.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-muted">
                  Tidak ada hasil untuk &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul role="listbox" aria-label="Daftar perintah cepat" className="space-y-1">
                  {filteredCommands.map((cmd, idx) => {
                    const isSelected = idx === clampedIndex;
                    return (
                      <li key={cmd.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={cmd.onSelect}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors ${
                            isSelected
                              ? 'bg-blueprint text-white'
                              : 'text-ink hover:bg-surface-elevated'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                                isSelected
                                  ? 'bg-lime text-blueprint-ink'
                                  : 'bg-surface-elevated text-blueprint'
                              }`}
                            >
                              {cmd.icon}
                            </span>
                            <div>
                              <p className="text-xs font-bold sm:text-sm">
                                {cmd.label}
                              </p>
                              <p
                                className={`text-[11px] ${
                                  isSelected ? 'text-white/75' : 'text-muted'
                                }`}
                              >
                                {cmd.subtitle}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`hidden rounded-full px-2 py-0.5 font-mono text-[10px] sm:inline-block ${
                              isSelected
                                ? 'bg-white/15 text-lime'
                                : 'bg-surface-elevated text-muted'
                            }`}
                          >
                            {cmd.group}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Keyboard Shortcut Footer Hints */}
            <div className="flex items-center justify-between border-t border-border bg-surface-elevated/60 px-5 py-2.5 font-mono text-[11px] text-muted">
              <span>↑↓ Navigasi · Enter Pilih · Esc Tutup</span>
              <span className="font-semibold text-blueprint">Ctrl + K</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
