export function HeroFallback2D() {
  return (
    <div
      data-testid="hero-fallback-2d"
      role="img"
      aria-label="Ilustrasi siluet anime Gojo Satoru bergaya editorial"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-surface select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(56, 189, 248, 0.11), transparent 48%), radial-gradient(circle at 35% 68%, rgba(255, 77, 45, 0.14), transparent 55%)',
        }}
      />

      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        {/* Manga speed/editorial frame hairlines */}
        <line x1="28" y1="34" x2="392" y2="34" stroke="#26262E" strokeWidth="1" />
        <line x1="28" y1="386" x2="392" y2="386" stroke="#26262E" strokeWidth="1" />

        {/* Broken Unlimited Void slash arcs (no spheres) */}
        <path
          d="M 88 228 A 128 128 0 0 1 296 106"
          stroke="#FF4D2D"
          strokeWidth="2"
          strokeOpacity="0.82"
        />
        <path
          d="M 332 198 A 126 126 0 0 1 132 318"
          stroke="#38BDF8"
          strokeWidth="1.6"
          strokeOpacity="0.6"
        />

        {/* Spiky White Hair Crown Silhouette */}
        <path
          d="M148 168 L112 132 L144 136 L118 88 L162 114 L158 56 L192 102 L210 46 L228 102 L262 56 L258 114 L302 88 L276 136 L308 132 L272 168 Z"
          fill="#F4F1EA"
          stroke="#07070A"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Anime Face & Sharp Chin */}
        <path
          d="M156 176 L264 176 L258 224 L210 264 L162 224 Z"
          fill="#FADAC3"
          stroke="#07070A"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Pitch-Black Blindfold Wrap */}
        <path
          d="M150 162 L270 162 L267 204 L153 204 Z"
          fill="#101017"
          stroke="#07070A"
          strokeWidth="3"
        />
        {/* Six Eyes glowing azure slits beneath blindfold */}
        <line x1="168" y1="205" x2="196" y2="207" stroke="#38BDF8" strokeWidth="2.6" />
        <line x1="252" y1="205" x2="224" y2="207" stroke="#38BDF8" strokeWidth="2.6" />

        {/* Confident Smirk */}
        <path
          d="M196 238 Q212 245 226 235"
          stroke="#141418"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* High-Collar Jujutsu Dark Uniform & Shoulders */}
        <path
          d="M168 250 L252 250 L264 294 L328 322 L342 386 L78 386 L92 322 L156 294 Z"
          fill="#12141E"
          stroke="#07070A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Gold Jujutsu Button */}
        <circle cx="182" cy="316" r="6" fill="#F5B942" stroke="#07070A" strokeWidth="2" />

        {/* Muryokusho Crossed-Finger Seal Silhouette */}
        <path
          d="M204 358 L204 296 M216 358 L200 298"
          stroke="#FADAC3"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Jagged Black Flash Cursed Energy Lightning */}
        <polyline
          points="84,296 116,258 100,242 132,198"
          stroke="#FF4D2D"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polyline
          points="336,286 304,246 320,228 292,188"
          stroke="#FF4D2D"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
