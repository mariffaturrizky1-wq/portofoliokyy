import {
  CheckCircle2,
  KeyRound,
  Lock,
  Minus,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Unlock,
} from 'lucide-react';
import { useMemo, useState } from 'react';

interface CaseStudyPlaygroundProps {
  slug: string;
}

/* ============================================================================
 * 1. RC5 / RC6 Reversible Block-Rotation Cipher Demo (Client-Side UTF-8 <-> Hex)
 * ============================================================================ */
function deriveKeyBytes(key: string, rounds: number): number[] {
  const cleanKey = key.length > 0 ? key : 'default-key';
  const schedule: number[] = [];
  let acc = rounds * 37;
  for (let i = 0; i < 32; i += 1) {
    const code = cleanKey.charCodeAt(i % cleanKey.length);
    acc = (acc * 31 + code + i * 17) & 0xff;
    schedule.push(acc);
  }
  return schedule;
}

function rotateLeft8(byte: number, shift: number): number {
  const s = shift & 7;
  return ((byte << s) | (byte >> (8 - s))) & 0xff;
}

function rotateRight8(byte: number, shift: number): number {
  const s = shift & 7;
  return ((byte >> s) | (byte << (8 - s))) & 0xff;
}

function encryptDemo(
  plaintext: string,
  key: string,
  algo: 'RC5' | 'RC6',
): string {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(plaintext);
  const rounds = algo === 'RC6' ? 20 : 12;
  const schedule = deriveKeyBytes(key, rounds);

  const out: string[] = [];
  for (let i = 0; i < bytes.length; i += 1) {
    let b = bytes[i];
    for (let r = 0; r < 4; r += 1) {
      const k = schedule[(i + r * 5) % schedule.length];
      b = rotateLeft8(b ^ k, (k % 5) + 1);
      b = (b + schedule[(r * 7 + i) % schedule.length]) & 0xff;
    }
    out.push(b.toString(16).padStart(2, '0').toUpperCase());
  }
  return out.join(' ');
}

function decryptDemo(
  cipherHex: string,
  key: string,
  algo: 'RC5' | 'RC6',
): string {
  const cleanTokens = cipherHex
    .trim()
    .split(/\s+/)
    .filter((tok) => /^[0-9a-fA-F]{2}$/.test(tok));
  const rounds = algo === 'RC6' ? 20 : 12;
  const schedule = deriveKeyBytes(key, rounds);

  const out = new Uint8Array(cleanTokens.length);
  for (let i = 0; i < cleanTokens.length; i += 1) {
    let b = Number.parseInt(cleanTokens[i], 16);
    for (let r = 3; r >= 0; r -= 1) {
      const k = schedule[(i + r * 5) % schedule.length];
      b = (b - schedule[(r * 7 + i) % schedule.length] + 256) & 0xff;
      b = rotateRight8(b, (k % 5) + 1) ^ k;
    }
    out[i] = b;
  }
  return new TextDecoder().decode(out);
}

function Rc5Rc6Playground() {
  const [algo, setAlgo] = useState<'RC5' | 'RC6'>('RC6');
  const [plaintext, setPlaintext] = useState(
    'Dokumen Administrasi Akademik 2026',
  );
  const [secretKey, setSecretKey] = useState('mmr-kriptografi-26');
  const [decryptedPreview, setDecryptedPreview] = useState<string | null>(null);

  const cipherHex = useMemo(
    () => encryptDemo(plaintext, secretKey, algo),
    [algo, plaintext, secretKey],
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-6">
        <div className="flex items-center gap-2">
          {(['RC5', 'RC6'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={algo === mode}
              onClick={() => {
                setAlgo(mode);
                setDecryptedPreview(null);
              }}
              className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-extrabold transition-colors ${
                algo === mode
                  ? 'bg-lime text-blueprint-ink'
                  : 'border border-white/20 bg-white/10 text-white hover:border-lime'
              }`}
            >
              Algoritma {mode} ({mode === 'RC6' ? '20 Rounds' : '12 Rounds'})
            </button>
          ))}
        </div>

        <div>
          <label
            htmlFor="cipher-plaintext"
            className="block font-mono text-xs font-semibold text-white/85 uppercase"
          >
            Plaintext Input
          </label>
          <input
            id="cipher-plaintext"
            type="text"
            value={plaintext}
            onChange={(e) => {
              setPlaintext(e.target.value);
              setDecryptedPreview(null);
            }}
            className="mt-1.5 w-full rounded-2xl border border-white/25 bg-blueprint-ink/70 px-4 py-2.5 text-sm text-white focus:border-lime focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="cipher-key"
            className="flex items-center gap-1.5 font-mono text-xs font-semibold text-white/85 uppercase"
          >
            <KeyRound aria-hidden="true" className="h-3.5 w-3.5 text-lime" />
            <span>Secret Key</span>
          </label>
          <input
            id="cipher-key"
            type="text"
            value={secretKey}
            onChange={(e) => {
              setSecretKey(e.target.value);
              setDecryptedPreview(null);
            }}
            className="mt-1.5 w-full rounded-2xl border border-white/25 bg-blueprint-ink/70 px-4 py-2.5 font-mono text-xs text-lime focus:border-lime focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-white/20 bg-blueprint-ink/85 p-5 lg:col-span-6">
        <div>
          <div className="flex items-center justify-between font-mono text-xs text-white/75">
            <span className="inline-flex items-center gap-1.5 text-lime">
              <Lock aria-hidden="true" className="h-3.5 w-3.5" />
              <span>CIPHERTEXT OUTPUT ({algo} HEX)</span>
            </span>
            <span>{plaintext.length} BYTES</span>
          </div>

          <p
            data-testid="cipher-hex-output"
            className="mt-3 rounded-xl border border-white/10 bg-black/30 p-3.5 font-mono text-xs leading-relaxed break-all text-lime"
          >
            {cipherHex || '—'}
          </p>
        </div>

        <div className="mt-4 border-t border-white/15 pt-4">
          <button
            type="button"
            onClick={() =>
              setDecryptedPreview(decryptDemo(cipherHex, secretKey, algo))
            }
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-lime px-4 py-2 font-mono text-xs font-extrabold text-blueprint-ink transition-colors hover:bg-lime-hover"
          >
            <Unlock aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Uji Dekripsi Balik</span>
          </button>

          {decryptedPreview !== null ? (
            <p className="mt-3 font-mono text-xs text-white">
              <span className="text-lime">Hasil Dekripsi Valid:</span>{' '}
              &ldquo;{decryptedPreview}&rdquo;
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. Inventory REST API & SPA Mutation Simulator (Laravel + React)
 * ============================================================================ */
interface DemoInventoryItem {
  id: number;
  sku: string;
  name: string;
  stock: number;
}

const INITIAL_INVENTORY: readonly DemoInventoryItem[] = [
  { id: 101, sku: 'INV-LTP-01', name: 'ThinkPad T14 Gen 4', stock: 14 },
  { id: 102, sku: 'INV-RTR-02', name: 'MikroTik RB450Gx4', stock: 9 },
  { id: 103, sku: 'INV-MON-03', name: 'Monitor IPS 27" QHD', stock: 21 },
];

function InventoryApiPlayground() {
  const [items, setItems] = useState<DemoInventoryItem[]>([
    ...INITIAL_INVENTORY,
  ]);
  const [lastApiLog, setLastApiLog] = useState<string>(() =>
    JSON.stringify(
      {
        endpoint: 'GET /api/v1/inventory',
        status: '200 OK',
        total_items: INITIAL_INVENTORY.length,
      },
      null,
      2,
    ),
  );

  const mutateStock = (id: number, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) {
          return item;
        }
        const nextStock = Math.max(0, item.stock + delta);
        setLastApiLog(
          JSON.stringify(
            {
              endpoint: 'POST /api/v1/transactions',
              status: '201 Created',
              sku: item.sku,
              mutation: delta > 0 ? `+${delta} (IN)` : `${delta} (OUT)`,
              stock_after: nextStock,
            },
            null,
            2,
          ),
        );
        return { ...item, stock: nextStock };
      }),
    );
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-7">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/20 bg-blueprint-ink/65 px-4 py-3.5"
          >
            <div>
              <p className="font-mono text-[11px] text-lime">{item.sku}</p>
              <p className="font-display text-sm font-extrabold text-white">
                {item.name}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label={`Kurangi stok ${item.name}`}
                onClick={() => mutateStock(item.id, -1)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-lime hover:text-lime"
              >
                <Minus aria-hidden="true" className="h-3.5 w-3.5" />
              </button>

              <span className="min-w-12 text-center font-mono text-sm font-extrabold text-lime tabular-nums">
                {item.stock}
              </span>

              <button
                type="button"
                aria-label={`Tambah stok ${item.name}`}
                onClick={() => mutateStock(item.id, 1)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-lime text-blueprint-ink transition-colors hover:bg-lime-hover"
              >
                <Plus aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/20 bg-blueprint-ink/85 p-4 lg:col-span-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-xs text-lime">
          <span>LARAVEL JSON RESPONSE</span>
          <button
            type="button"
            onClick={() => setItems([...INITIAL_INVENTORY])}
            className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-white/75 hover:text-lime"
          >
            <RefreshCw aria-hidden="true" className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
        <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-white/90">
          <code>{lastApiLog}</code>
        </pre>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. CodeIgniter 4 MVC Role-Based Access Control (RBAC) Simulator
 * ============================================================================ */
type Ci4Role = 'Admin' | 'Petugas' | 'Kepala Unit';

const ROLE_PERMISSIONS: Record<Ci4Role, readonly string[]> = {
  Admin: ['Input Arsip', 'Validasi Data', 'Ekspor Rekap', 'Kelola Akun'],
  Petugas: ['Input Arsip', 'Validasi Data'],
  'Kepala Unit': ['Validasi Data', 'Ekspor Rekap'],
};

const ALL_ACTIONS = [
  'Input Arsip',
  'Validasi Data',
  'Ekspor Rekap',
  'Kelola Akun',
] as const;

function Ci4RbacPlayground() {
  const [role, setRole] = useState<Ci4Role>('Admin');
  const [lastActionResult, setLastActionResult] = useState<string>(
    'Pilih peran pengguna lalu uji aksi endpoint MVC.',
  );

  const testAction = (action: string) => {
    const allowed = ROLE_PERMISSIONS[role].includes(action);
    setLastActionResult(
      allowed
        ? `200 OK — RoleGuard mengizinkan [${role}] menjalankan "${action}".`
        : `403 Forbidden — Filter RoleGuard menolak [${role}] pada aksi "${action}".`,
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {(['Admin', 'Petugas', 'Kepala Unit'] as const).map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={role === r}
            onClick={() => {
              setRole(r);
              setLastActionResult(`Sesi aktif diganti ke peran: ${r}`);
            }}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-extrabold transition-colors ${
              role === r
                ? 'bg-lime text-blueprint-ink'
                : 'border border-white/25 bg-white/10 text-white hover:border-lime'
            }`}
          >
            Peran: {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {ALL_ACTIONS.map((action) => {
          const isAllowed = ROLE_PERMISSIONS[role].includes(action);
          return (
            <button
              key={action}
              type="button"
              onClick={() => testAction(action)}
              className="flex cursor-pointer flex-col items-start justify-between rounded-2xl border border-white/20 bg-blueprint-ink/70 p-4 text-left transition-colors hover:border-lime"
            >
              <span className="font-display text-sm font-bold text-white">
                {action}
              </span>
              <span
                className={`mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-bold ${
                  isAllowed ? 'text-lime' : 'text-rose-300'
                }`}
              >
                {isAllowed ? (
                  <>
                    <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Diizinkan</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Dibatasi</span>
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <p
        role="status"
        className="rounded-2xl border border-white/15 bg-blueprint-ink/85 px-4 py-3 font-mono text-xs text-lime"
      >
        {lastActionResult}
      </p>
    </div>
  );
}

/* ============================================================================
 * 4. PHP Native Prepared Statements SQL Injection Defense Simulator
 * ============================================================================ */
function PhpPreparedSqlPlayground() {
  const [sampleMode, setSampleMode] = useState<'valid' | 'injection'>('valid');

  const inputSample =
    sampleMode === 'valid' ? 'rizky_admin' : "admin' OR '1'='1";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          aria-pressed={sampleMode === 'valid'}
          onClick={() => setSampleMode('valid')}
          className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-extrabold ${
            sampleMode === 'valid'
              ? 'bg-lime text-blueprint-ink'
              : 'border border-white/25 bg-white/10 text-white'
          }`}
        >
          Uji Username Normal
        </button>

        <button
          type="button"
          aria-pressed={sampleMode === 'injection'}
          onClick={() => setSampleMode('injection')}
          className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-extrabold ${
            sampleMode === 'injection'
              ? 'bg-lime text-blueprint-ink'
              : 'border border-white/25 bg-white/10 text-white'
          }`}
        >
          Simulasi Payload SQL Injection
        </button>
      </div>

      <div className="rounded-2xl border border-white/20 bg-blueprint-ink/85 p-5 font-mono text-xs leading-relaxed">
        <p className="text-white/70">
          $stmt = $mysqli-&gt;prepare(&quot;SELECT id, password_hash FROM users
          WHERE username = ?&quot;);
        </p>
        <p className="mt-1 text-lime">
          $stmt-&gt;bind_param(&quot;s&quot;, &quot;{inputSample}&quot;);
        </p>

        <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3 text-white">
          <ShieldCheck aria-hidden="true" className="h-4 w-4 text-lime" />
          <span>
            {sampleMode === 'valid'
              ? 'Parameter terikat aman -> Lanjut verifikasi password_verify() Bcrypt.'
              : 'SQL Injection Dinetralkan! Tanda kutip diperlakukan murni sebagai string literal (0 baris cocok).'}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyPlayground({ slug }: CaseStudyPlaygroundProps) {
  return (
    <section
      aria-labelledby="case-playground-heading"
      data-testid="case-study-playground"
      className="bg-blueprint-grid mt-12 rounded-3xl border border-blueprint p-6 text-white shadow-xl sm:p-9"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1 font-mono text-xs font-extrabold text-blueprint-ink uppercase">
            <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Interactive Sandbox</span>
          </span>
          <h2
            id="case-playground-heading"
            className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white"
          >
            Simulasi Fitur Langsung di Browser
          </h2>
        </div>

        <p className="font-mono text-xs text-white/75">
          CLIENT-SIDE DEMO · TANPA RELOAD
        </p>
      </div>

      {slug === 'rc5-rc6-encryption-app' ? (
        <Rc5Rc6Playground />
      ) : slug === 'sistem-manajemen-inventaris' ? (
        <InventoryApiPlayground />
      ) : slug === 'sistem-informasi-ci4' ? (
        <Ci4RbacPlayground />
      ) : (
        <PhpPreparedSqlPlayground />
      )}
    </section>
  );
}
