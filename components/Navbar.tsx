"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const navLinks = [
  { href: "/", label: "Hem" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kurser", label: "Kurser & priser" },
  { href: "/kontakt", label: "Kontakt" },
];

type AuthState = { name: string; initial: string } | null;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [auth, setAuth] = useState<AuthState | undefined>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) { setAuth(null); return; }
      const { data } = await supabase
        .from("profiles")
        .select("full_name, email")
        .eq("id", user.id)
        .single();
      const name = data?.full_name ?? data?.email ?? "Mina sidor";
      setAuth({ name, initial: name.charAt(0).toUpperCase() });
    });
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-50 bg-ivory border-b border-sand/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Korancenter logga"
              width={52}
              height={52}
              className="object-contain mix-blend-multiply"
              priority
            />
            <div className="hidden sm:block">
              <p className="font-serif text-xl leading-tight text-ink">
                Koran<span className="text-brand">center</span>
              </p>
              <p className="text-xs text-ink/60 tracking-wide">Lär dig Koranen</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`text-sm font-medium transition-colors hover:text-brand border-b-2 pb-0.5 ${
                  pathname === link.href
                    ? "text-brand border-brand"
                    : "text-ink/80 border-transparent"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Auth buttons – desktop */}
          <div className="hidden md:flex items-center gap-3">
            {auth === undefined ? (
              /* Laddar – visa ingenting för att undvika flash */
              <div className="w-24 h-9" />
            ) : auth ? (
              /* Inloggad */
              <div className="flex items-center gap-3">
                <Link
                  href="/portal"
                  className="flex items-center gap-2 text-sm font-medium text-ink/80 hover:text-brand transition-colors"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold bg-brand">
                    {auth.initial}
                  </div>
                  <span className="hidden lg:block max-w-[120px] truncate">{auth.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-ink/60 hover:text-red-600 transition-colors"
                >
                  Logga ut
                </button>
              </div>
            ) : (
              /* Ej inloggad */
              <>
                <Link
                  href="/logga-in"
                  className="text-sm font-medium text-ink/80 hover:text-brand transition-colors"
                >
                  Elevportal
                </Link>
                <Link
                  href="/kurser"
                  className="text-sm font-semibold text-white bg-brand px-5 py-2 rounded-full transition-colors hover:bg-brand-dark active:translate-y-px"
                >
                  Anmäl dig
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2.5 -mr-2.5 rounded-md text-ink/80"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Stäng meny" : "Öppna meny"}
            aria-expanded={open}
            aria-controls="mobilmeny"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobilmeny" className="md:hidden border-t border-sand/70 bg-ivory px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`block text-base font-medium py-3 transition-colors hover:text-brand ${
                pathname === link.href ? "text-brand" : "text-ink/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-sand/70 flex flex-col gap-2">
            {auth ? (
              <>
                <Link
                  href="/portal"
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-ink/80 py-3 transition-colors hover:text-brand"
                >
                  Mina sidor ({auth.name})
                </Link>
                <button
                  onClick={() => { setOpen(false); handleLogout(); }}
                  className="block w-full text-left text-base font-medium text-red-700 py-3"
                >
                  Logga ut
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/logga-in"
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-ink/80 py-3 transition-colors hover:text-brand"
                >
                  Elevportal
                </Link>
                <Link
                  href="/kurser"
                  onClick={() => setOpen(false)}
                  className="block text-base font-semibold text-white bg-brand text-center px-4 py-3 mt-2 rounded-full transition-colors hover:bg-brand-dark"
                >
                  Anmäl dig
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
