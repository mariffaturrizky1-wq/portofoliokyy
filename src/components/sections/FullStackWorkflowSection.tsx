import {
  CheckCircle2,
  Database,
  Layout,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';
import { SectionHeading } from '../ui/SectionHeading';

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  stackLabel: string;
  summary: string;
  artifactTitle: string;
  codePreview: string;
  deliverables: readonly string[];
  icon: ReactNode;
}

const WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    id: 'erd',
    step: '01',
    title: 'Perancangan ERD & Skema MySQL',
    stackLabel: 'MySQL · Relasi & Normalisasi',
    summary:
      'Memetakan entitas bisnis, relasi foreign key, tipe data presisi, serta indexing agar query tetap ringan saat data bertumbuh.',
    artifactTitle: 'schema/inventory_erd.sql',
    codePreview: `CREATE TABLE products (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  sku VARCHAR(32) NOT NULL UNIQUE,
  name VARCHAR(140) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  INDEX idx_products_sku (sku)
);

CREATE TABLE stock_transactions (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  product_id BIGINT UNSIGNED NOT NULL,
  type ENUM('IN', 'OUT') NOT NULL,
  qty INT UNSIGNED NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id)
);`,
    deliverables: [
      'Diagram Relasi (ERD)',
      'Migrasi Database Terversi',
      'Integritas Foreign Key',
    ],
    icon: <Database aria-hidden="true" className="h-4 w-4" />,
  },
  {
    id: 'backend',
    step: '02',
    title: 'Backend REST API & Arsitektur MVC',
    stackLabel: 'Laravel · CodeIgniter 4 · PHP',
    summary:
      'Membangun lapisan logika bisnis terpisah lewat pola MVC, validasi server ketat, autentikasi berbasis peran (RBAC), dan respons JSON konsisten.',
    artifactTitle: 'app/Http/Controllers/TransactionController.php',
    codePreview: `public function store(StoreTransactionRequest $request): JsonResponse
{
    $validated = $request->validated();

    $record = DB::transaction(function () use ($validated) {
        $product = Product::lockForUpdate()->findOrFail($validated['product_id']);
        $product->adjustStock($validated['type'], $validated['qty']);
        return $product->transactions()->create($validated);
    });

    return response()->json(['status' => 'ok', 'data' => $record], 201);
}`,
    deliverables: [
      'REST Endpoint Terstruktur',
      'RBAC & Session Guard',
      'Transaksi DB Atomik',
    ],
    icon: <Server aria-hidden="true" className="h-4 w-4" />,
  },
  {
    id: 'frontend',
    step: '03',
    title: 'Antarmuka React & Interaksi Presisi',
    stackLabel: 'React 19 · TypeScript · Tailwind v4',
    summary:
      'Merakit komponen modular bertipe ketat dengan umpan balik instan tanpa reload halaman, animasi GSAP/Motion halus, dan responsif dari 375px hingga desktop.',
    artifactTitle: 'src/features/inventory/useStockSync.ts',
    codePreview: `export async function submitStockMutation(payload: StockPayload) {
  const res = await fetch('/api/v1/transactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Gagal memperbarui stok');
  return (await res.json()) as ApiSuccess<TransactionDto>;
}`,
    deliverables: [
      'Komponen UI Reusable',
      'Aksesibilitas Keyboard & WCAG',
      'Motion Halus (Reduced-Motion Safe)',
    ],
    icon: <Layout aria-hidden="true" className="h-4 w-4" />,
  },
  {
    id: 'quality',
    step: '04',
    title: 'Keamanan Input & Pengujian Otomatis',
    stackLabel: 'Vitest · Prepared SQL · Typecheck',
    summary:
      'Memastikan sistem tahan dari celah SQL Injection (prepared statements), bot spam (honeypot), serta terverifikasi lewat unit test dan build produksi bersih.',
    artifactTitle: 'verification/quality-gate.sh',
    codePreview: `$ npx tsc --noEmit      # 0 TypeScript errors (strict: true)
$ npm run lint          # 0 ESLint warnings / errors
$ npm test              # Vitest + Testing Library suite green
$ npm run build         # Clean code-split production bundle`,
    deliverables: [
      'Prepared Statements & Hashing',
      'Unit & Routing Test Suite',
      'Bundle Produksi Teroptimasi',
    ],
    icon: <ShieldCheck aria-hidden="true" className="h-4 w-4" />,
  },
];

export function FullStackWorkflowSection() {
  const [activeId, setActiveId] = useState<string>(WORKFLOW_STAGES[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeStage =
    WORKFLOW_STAGES.find((stage) => stage.id === activeId) ??
    WORKFLOW_STAGES[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || isReducedMotionPreferred()) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.from('.gsap-workflow-step', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="workflow"
      aria-labelledby="workflow-heading"
      className="bg-sheet-grid scroll-mt-20 border-b border-border py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 xl:pr-20">
        <SectionHeading
          index="01.B"
          eyebrow="Metodologi Full-Stack"
          headingId="workflow-heading"
          title="Alur Kerja End-to-End"
          accentWord="dari Database ke UI."
          description="Klik setiap tahapan untuk melihat bagaimana sebuah fitur dirancang mulai dari skema tabel MySQL, endpoint API, hingga antarmuka React yang teruji."
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left 5 Columns: Interactive Stage Selector Tabs */}
          <div
            role="tablist"
            aria-label="Tahapan alur kerja pengembangan"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {WORKFLOW_STAGES.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  id={`workflow-tab-${stage.id}`}
                  aria-selected={isSelected}
                  aria-controls={`workflow-panel-${stage.id}`}
                  onClick={() => setActiveId(stage.id)}
                  className={`gsap-workflow-step group flex w-full cursor-pointer items-start gap-4 rounded-3xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-blueprint bg-blueprint text-white shadow-lg'
                      : 'border-border bg-surface text-ink shadow-2xs hover:border-blueprint/45'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl font-mono text-xs font-extrabold ${
                      isSelected
                        ? 'bg-lime text-blueprint-ink'
                        : 'bg-surface-elevated text-blueprint'
                    }`}
                  >
                    {stage.step}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-mono text-[11px] font-semibold ${
                        isSelected ? 'text-lime' : 'text-muted'
                      }`}
                    >
                      {stage.stackLabel}
                    </p>
                    <h3 className="mt-0.5 font-display text-base leading-snug font-extrabold tracking-tight sm:text-lg">
                      {stage.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Live Blueprint Code & Deliverable Workbench */}
          <div className="lg:col-span-7">
            <div
              role="tabpanel"
              id={`workflow-panel-${activeStage.id}`}
              aria-labelledby={`workflow-tab-${activeStage.id}`}
              className="bg-blueprint-grid flex h-full flex-col justify-between rounded-3xl border border-blueprint p-6 text-white shadow-xl sm:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1 font-mono text-xs font-extrabold text-blueprint-ink">
                        {activeStage.icon}
                        <span>TAHAP {activeStage.step}</span>
                      </span>
                      <span className="font-mono text-xs text-white/75">
                        {activeStage.stackLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white">
                      {activeStage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                      {activeStage.summary}
                    </p>

                    {/* Code / Schema Preview Terminal */}
                    <div className="mt-6 overflow-hidden rounded-2xl border border-white/20 bg-blueprint-ink/85 shadow-inner">
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-xs text-white/70">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-lime" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        </div>
                        <span className="truncate pl-2 text-[11px] text-lime">
                          {activeStage.artifactTitle}
                        </span>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-white/92">
                        <code>{activeStage.codePreview}</code>
                      </pre>
                    </div>
                  </div>

                  {/* Output Deliverables Strip */}
                  <div className="mt-6 border-t border-white/15 pt-5">
                    <p className="font-mono text-[11px] font-bold tracking-wider text-lime uppercase">
                      OUTPUT TAHAP INI
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {activeStage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-xs font-medium text-white"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-lime"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
