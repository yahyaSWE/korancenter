import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArchBadge, ArchMark, PageHeader } from "@/components/Arch";
import { teachers } from "@/lib/teachers";

const reasons = [
  "Helt online – du lär dig hemifrån",
  "Utbildade lärare med sanad och ijaza",
  "En trygg miljö med enbart kvinnliga lärare",
  "Undervisning anpassad efter din nivå",
  "Flexibla tider som passar ditt schema",
  "Läxor och lektionsmaterial i elevportalen",
];

export default function OmOss() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-ivory text-ink">
        <PageHeader
          eyebrow="Om Korancenter · grundat 2020"
          title="Koranundervisning för kvinnor, var du än bor"
          lead="Vi är ett online-institut som gör koranundervisning tillgänglig för alla kvinnor – med lärare som själva har lärt sig av lärare."
        />

        {/* Vision */}
        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-[1.3fr_1fr] gap-14 lg:gap-20 items-start">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-6">Vår vision</h2>
              <div className="space-y-5 text-ink/75 text-lg leading-relaxed">
                <p>
                  Korancenter grundades med övertygelsen att alla muslimska kvinnor förtjänar tillgång till
                  professionell koranundervisning – i en trygg, respektfull och bekväm miljö.
                </p>
                <p>
                  Vi undervisar helt online, så att du kan lära dig Koranen hemifrån och i din egen takt. Alla
                  våra lärare är kvinnor med gedigen utbildning och dokumenterad kompetens.
                </p>
                <p>
                  Målet är inte bara att lära ut läsning och memorering. Vi vill också inspirera till en djupare
                  relation till Koranen och dess budskap.
                </p>
              </div>
            </div>

            <div className="bg-parchment rounded-2xl p-8 sm:p-10">
              <ArchMark className="w-7 h-10 mb-5" />
              <h3 className="font-serif text-2xl mb-6">Varför Korancenter?</h3>
              <ul className="space-y-3.5">
                {reasons.map((r) => (
                  <li key={r} className="flex gap-3 text-ink/80 leading-snug">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Lärare */}
        <section className="bg-parchment">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">Våra lärare</h2>
            <p className="text-ink/70 text-lg leading-relaxed max-w-2xl mb-14">
              Koranen har alltid förts vidare från lärare till elev. Möt kvinnorna som undervisar hos oss.
            </p>
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-14">
              {teachers.map((t) => (
                <article key={t.name} className="grid grid-cols-[auto_1fr] items-end sm:items-start gap-x-5 sm:gap-x-6 gap-y-5">
                  {/* Mobil: märket bredvid namnet och texten i full bredd under. Större skärm: märket i egen spalt. */}
                  <div className="sm:row-span-2">
                    <ArchBadge initials={t.initials} size="lg" />
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl mb-1">{t.name}</h3>
                    <p className="text-sm font-medium text-brand">{t.title}</p>
                  </div>
                  <div className="col-span-2 sm:col-span-1 sm:col-start-2">
                    <p className="text-ink/75 leading-relaxed mb-5">{t.bio}</p>
                    <ul className="flex flex-wrap gap-2">
                      {t.specialties.map((s) => (
                        <li key={s} className="text-xs font-medium text-brand bg-brand-soft px-2.5 py-1 rounded-full">{s}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Avslutning */}
        <section className="bg-plum text-ivory">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center">
            <ArchMark className="w-8 h-12 mx-auto mb-6" color="#D9B56B" />
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">Vill du läsa med oss?</h2>
            <p className="text-ivory/80 text-lg leading-relaxed mb-8">
              Se vilka grupper som finns just nu och skicka en ansökan. Läraren hjälper dig hitta rätt nivå.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link href="/kurser" className="inline-flex items-center justify-center text-base font-semibold text-plum bg-gold-light px-7 py-3.5 rounded-full transition-colors hover:bg-gold-soft active:translate-y-px">
                Se kurser & priser
              </Link>
              <Link href="/kontakt" className="font-medium text-ivory underline underline-offset-4 decoration-gold-light/60 hover:decoration-current transition-colors">
                Kontakta oss
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
