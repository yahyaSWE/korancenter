import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/", label: "Hem" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kurser", label: "Kurser & priser" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/logga-in", label: "Elevportal" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-10">
          {/* Varumärke */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-14 h-14 rounded-xl bg-ivory p-1.5 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Korancenter logga"
                  width={52}
                  height={52}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <p className="font-serif text-xl leading-tight">
                  Koran<span className="text-brand-light">center</span>
                </p>
                <p className="text-xs text-ivory/50">Lär dig Koranen</p>
              </div>
            </Link>
            <p className="text-sm text-ivory/60 leading-relaxed max-w-sm">
              Koranundervisning online för kvinnor – med kvinnliga lärare som har sanad och ijaza.
            </p>
          </div>

          {/* Sidor */}
          <div>
            <h3 className="font-serif text-lg text-gold-light mb-4">Sidor</h3>
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-sm text-ivory/70 hover:text-ivory transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="font-serif text-lg text-gold-light mb-4">Kontakt</h3>
            <a href="mailto:info@korancenter.se" className="text-sm text-ivory/80 hover:text-ivory underline underline-offset-4 decoration-ivory/30 hover:decoration-ivory transition-colors">
              info@korancenter.se
            </a>
            <p className="text-sm text-ivory/50 mt-4">Undervisning sker online via videosamtal.</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ivory/60">
          <p>&copy; {new Date().getFullYear()} Korancenter. Alla rättigheter förbehållna.</p>
          <div className="flex gap-4">
            <Link href="/integritetspolicy" className="inline-block py-1 hover:text-ivory transition-colors">Integritetspolicy</Link>
            <Link href="/villkor" className="inline-block py-1 hover:text-ivory transition-colors">Villkor</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
