/** Valvformen från logotypen – sajtens genomgående formelement. */
export const BRAND = "#6B35A0";
export const ARCH_PATH = "M0 400V170C0 104 52 58 120 0C188 58 240 104 240 170V400Z";

/** Skalar valvet kring mitten av underkanten, så att alla band slutar på samma linje. */
const inset = (s: number) => `translate(120 400) scale(${s}) translate(-120 -400)`;

/** Stort valv med koncentriska band, som i logotypen. Innehållet placeras i valvets nedre del. */
export function ArchFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full max-w-[280px] sm:max-w-[360px] mx-auto aspect-[240/400]">
      <svg viewBox="0 0 240 400" className="absolute inset-0 w-full h-full" aria-hidden>
        <path d={ARCH_PATH} fill={BRAND} />
        <path d={ARCH_PATH} transform={inset(0.955)} fill="#FBF7F0" />
        <path d={ARCH_PATH} transform={inset(0.94)} fill="#B7862E" />
        <path d={ARCH_PATH} transform={inset(0.92)} fill="#FBF7F0" />
        <path d={ARCH_PATH} transform={inset(0.905)} fill="#F3EADB" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 top-[24%] flex flex-col items-center justify-center px-9 text-center">
        {children}
      </div>
    </div>
  );
}

/** Litet valv med initialer – används för lärare. */
export function ArchBadge({ initials, size = "md" }: { initials: string; size?: "md" | "lg" }) {
  const box = size === "lg" ? "w-20 h-[104px]" : "w-14 h-[72px]";
  const text = size === "lg" ? "text-2xl bottom-4" : "text-lg bottom-3";
  return (
    <div className={`relative shrink-0 ${box}`}>
      <svg viewBox="0 0 240 400" className="absolute inset-0 w-full h-full" aria-hidden>
        <path d={ARCH_PATH} fill="#EDE3F7" stroke={BRAND} strokeWidth="10" />
      </svg>
      <span className={`absolute inset-x-0 text-center font-serif text-brand ${text}`}>{initials}</span>
    </div>
  );
}

/** Litet valv som dekor, t.ex. ovanför en rubrik. */
export function ArchMark({ className = "w-8 h-12", color = BRAND }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 240 400" className={className} aria-hidden>
      <path d={ARCH_PATH} fill="none" stroke={color} strokeWidth="18" />
    </svg>
  );
}

/**
 * Svagt islamiskt stjärnmönster (åttauddig stjärna, khatam) som bakgrund.
 * Placeras i en sektion med `relative overflow-hidden`. Masken tonar ut mönstret mot kanterna
 * så att det ligger bakom valvet och inte under brödtexten.
 */
export function GeometricPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    >
      <defs>
        <pattern id="kc-khatam" width="80" height="80" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#B7862E" strokeWidth="1">
            {/* Åttauddig stjärna av två kvadrater */}
            <rect x="23" y="23" width="34" height="34" />
            <rect x="23" y="23" width="34" height="34" transform="rotate(45 40 40)" />
            <circle cx="40" cy="40" r="7" />
            {/* Linjer som binder ihop stjärnorna till ett nät */}
            <path d="M0 40H16M64 40H80M40 0V16M40 64V80" />
            <path d="M0 0L23 23M80 0L57 23M0 80L23 57M80 80L57 57" />
            {/* Små romber där fyra rutor möts */}
            <path d="M0 -10L10 0L0 10L-10 0Z M80 -10L90 0L80 10L70 0Z M0 70L10 80L0 90L-10 80Z M80 70L90 80L80 90L70 80Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kc-khatam)" />
    </svg>
  );
}

/** Ljus sidrubrik för undersidor. */
export function PageHeader({ eyebrow, title, lead, narrow = false }: {
  eyebrow?: string;
  title: string;
  lead?: string;
  /** Smal bredd, för sidor med en smal textspalt (t.ex. villkor). */
  narrow?: boolean;
}) {
  return (
    <section className="border-b border-sand/70">
      <div className={`${narrow ? "max-w-3xl" : "max-w-6xl"} mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-20 lg:pb-16`}>
        {eyebrow && <p className="text-sm font-medium tracking-wide text-gold-deep mb-5">{eyebrow}</p>}
        <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight mb-5 max-w-3xl">{title}</h1>
        {lead && <p className="text-lg text-ink/70 leading-relaxed max-w-2xl">{lead}</p>}
      </div>
    </section>
  );
}
