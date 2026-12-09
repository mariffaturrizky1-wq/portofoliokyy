import { Check, Copy, FileText, MapPin, Printer, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { contactInfo } from '../../data/contact';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { skillGroups } from '../../data/skills';
import { useClipboard } from '../../hooks/useClipboard';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function buildPlainTextResumeSummary(): string {
  const skillsLine = skillGroups
    .map((g) => `${g.category}: ${g.items.map((i) => i.name).join(', ')}`)
    .join('\n');
  return `${profile.name} — ${profile.role}\nLokasi: ${profile.location} | Email: ${contactInfo.email}\nStatus: ${profile.availability}\n\nRingkasan:\n${profile.bio.join(' ')}\n\nKeahlian:\n${skillsLine}`;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const { copied, copy } = useClipboard();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-blueprint-ink/75 backdrop-blur-sm"
          />

          {/* Printable ATS-Friendly Resume Sheet */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.24 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border bg-surface text-ink shadow-2xl"
          >
            {/* Modal Action Header */}
            <div className="bg-blueprint-grid flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4 text-white print:hidden">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime text-blueprint-ink">
                  <FileText aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h2
                    id="resume-modal-title"
                    className="font-display text-base font-extrabold tracking-tight"
                  >
                    Curriculum Vitae — {profile.name}
                  </h2>
                  <p className="font-mono text-[11px] text-white/75">
                    Format Ringkas ATS-Ready · Magang &amp; Freelance
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    void copy(buildPlainTextResumeSummary());
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-blueprint-ink/50 px-3.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-lime hover:text-lime"
                >
                  {copied ? (
                    <>
                      <Check aria-hidden="true" className="h-3.5 w-3.5 text-lime" />
                      <span>Ringkasan Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Salin Ringkasan</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrintResume}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-lime px-4 py-1.5 font-mono text-xs font-extrabold text-blueprint-ink shadow-sm transition-colors hover:bg-lime-hover"
                >
                  <Printer aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Cetak / Simpan PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup pratinjau CV"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-blueprint-ink/50 text-white transition-colors hover:border-lime hover:text-lime"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable CV Document Body */}
            <div className="overflow-y-auto p-6 sm:p-8">
              {/* Header Identity */}
              <div className="border-b border-border pb-6">
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {profile.name}
                </h3>
                <p className="mt-1 font-mono text-xs font-bold tracking-wider text-blueprint uppercase">
                  {profile.role} · {profile.availability}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-blueprint" />
                    <span>{profile.location}</span>
                  </span>
                  <span>{contactInfo.email}</span>
                  {contactInfo.socialLinks.slice(0, 2).map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blueprint underline underline-offset-2"
                    >
                      {s.label} ({s.handle})
                    </a>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-bold tracking-wider text-blueprint uppercase">
                  Profil Profesional
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {profile.bio.join(' ')}
                </p>
              </div>

              {/* Experience */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-bold tracking-wider text-blueprint uppercase">
                  Pengalaman Pengembangan &amp; Akademik
                </h4>
                <div className="mt-3 space-y-4">
                  {profile.experience.map((exp) => (
                    <div
                      key={`${exp.period}-${exp.role}`}
                      className="rounded-2xl border border-border bg-surface-elevated/45 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-display text-sm font-extrabold text-ink">
                          {exp.role}
                        </p>
                        <span className="font-mono text-xs font-semibold text-blueprint tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-muted">
                        {exp.company}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink/85">
                        {exp.highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Projects */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-bold tracking-wider text-blueprint uppercase">
                  Proyek &amp; Studi Kasus Utama
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {projects.map((proj) => (
                    <div
                      key={proj.slug}
                      className="rounded-2xl border border-border p-4"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                        <span className="font-bold text-blueprint">
                          {proj.role}
                        </span>
                        <span>{proj.year}</span>
                      </div>
                      <p className="mt-1 font-display text-sm font-extrabold text-ink">
                        {proj.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {proj.summary}
                      </p>
                      <p className="mt-2 font-mono text-[11px] font-semibold text-ink/80">
                        Stack: {proj.tags.join(' · ')}
                      </p>
                      {proj.liveUrl ? (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-block font-mono text-[11px] font-bold text-blueprint underline underline-offset-2"
                        >
                          Live: {proj.liveUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '')}
                        </a>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-bold tracking-wider text-blueprint uppercase">
                  Keahlian Teknis
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {skillGroups.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-2xl bg-surface-elevated/55 p-3.5"
                    >
                      <p className="font-display text-xs font-extrabold text-ink">
                        {group.category}
                      </p>
                      <p className="mt-1 font-mono text-xs leading-relaxed text-muted">
                        {group.items.map((i) => i.name).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
