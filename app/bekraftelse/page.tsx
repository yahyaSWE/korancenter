import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArchFrame } from "@/components/Arch";

export default function Bekraftelse() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-ivory text-ink">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid md:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-sm font-medium tracking-wide text-gold-deep mb-5">Betalning bekräftad</p>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] tracking-tight mb-6">
              Välkommen – din kursplats är klar
            </h1>
            <p className="text-lg text-ink/75 leading-relaxed mb-3">
              Tack för din betalning. Din kursplats är nu aktiverad och prenumerationen är igång.
            </p>
            <p className="text-ink/60 leading-relaxed mb-10">
              Du debiteras månadsvis. Du kan när som helst avsluta prenumerationen direkt i din elevportal.
              Ett bekräftelsemejl är på väg – titta i skräpposten om det inte syns i inkorgen.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <Link
                href="/portal"
                className="inline-flex items-center justify-center font-semibold text-white bg-brand px-7 py-3.5 rounded-full transition-colors hover:bg-brand-dark active:translate-y-px"
              >
                Gå till elevportalen
              </Link>
              <Link href="/" className="font-medium link-underline">
                Tillbaka till startsidan
              </Link>
            </div>
          </div>

          <ArchFrame>
            <p dir="rtl" lang="ar" className="font-arabic text-4xl leading-[1.9] mb-3 text-brand">
              بِسْمِ اللَّهِ
            </p>
            <p className="font-serif italic text-ink/80 leading-snug">I Guds namn – lycka till med studierna.</p>
          </ArchFrame>
        </div>
      </main>
      <Footer />
    </>
  );
}
