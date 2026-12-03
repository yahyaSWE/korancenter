import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { teachers } from "@/lib/teachers";
import { ArchFrame, ArchBadge, ArchMark, GeometricPattern } from "@/components/Arch";

const disciplines = [
  {
    arabic: "تجويد",
    title: "Läsning & tajwid",
    desc: "Från de arabiska bokstäverna till flytande recitation. Du lär dig uttala varje bokstav rätt och följa reglerna för tajwid, i din egen takt.",
  },
  {
    arabic: "حفظ",
    title: "Memorering – hifz",
    desc: "Ett strukturerat upplägg för att memorera Koranen, där läraren lyssnar, rättar och hjälper dig repetera det du redan kan.",
  },
];

const steps = [
  {
    title: "Välj kurs och skicka en ansökan",
    desc: "Berätta kort var du befinner dig i dag. Det tar ett par minuter.",
  },
  {
    title: "Läraren placerar dig i rätt grupp",
    desc: "Du får besked och en betalningslänk via mejl. Titta i skräpposten om det dröjer.",
  },
  {
    title: "Första lektionen",
    desc: "Logga in i elevportalen och gå in i lektionen med ett klick.",
  },
];

const faqs = [
  { q: "Hur går undervisningen till?", a: "All undervisning sker online via videosamtal. Du behöver bara en dator, surfplatta eller telefon med kamera och mikrofon." },
  { q: "Är kurserna för alla åldrar?", a: "Vi tar emot elever från 11 år och uppåt. Barn och unga undervisas med anpassad pedagogik." },
  { q: "Hur betalar jag?", a: "Betalning sker månadsvis i förväg via Stripe, med kort eller Klarna. Du kan avsluta när du vill i elevportalen." },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-ivory text-ink">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-sand/70">
          <GeometricPattern className="opacity-25 [mask-image:radial-gradient(ellipse_60%_75%_at_78%_50%,black_20%,transparent_75%)] max-lg:[mask-image:radial-gradient(ellipse_90%_45%_at_50%_80%,black_15%,transparent_75%)]" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-20 items-center">
            <div>
              <h1 className="font-serif text-[2.6rem] sm:text-5xl lg:text-[3.6rem] leading-[1.08] tracking-tight mb-7">
                Lär dig läsa och memorera Koranen
              </h1>
              <p className="text-lg text-ink/70 leading-relaxed mb-10 max-w-xl">
                Kvinnliga lärare med sanad och ijaza, och undervisning hemifrån – oavsett om du börjar med de
                första bokstäverna eller vill memorera mer.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <Link
                  href="/kurser"
                  className="inline-flex items-center justify-center gap-2 text-base font-semibold text-white px-7 py-3.5 rounded-full transition-colors hover:bg-brand-dark active:translate-y-px bg-brand"
                >
                  Se kurser & priser
                </Link>
                <a href="#larare" className="text-base font-medium link-underline">
                  Möt lärarna
                </a>
              </div>
            </div>

            <ArchFrame>
              <p dir="rtl" lang="ar" className="font-arabic text-[1.65rem] sm:text-3xl leading-[1.9] mb-5 text-brand">
                وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ{" "}
                <br />
                فَهَلْ مِن مُّدَّكِرٍ
              </p>
              <p className="font-serif italic text-ink/80 leading-snug mb-3">
                ”Och Vi har gjort Koranen lätt att ta till sig och minnas – finns det då någon som tar den till sig?”
              </p>
              <p className="text-xs tracking-widest uppercase text-gold-deep">Al-Qamar 54:17</p>
            </ArchFrame>
          </div>
        </section>

        {/* Lärare */}
        <section id="larare" className="scroll-mt-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-5">Dina lärare</h2>
              <p className="text-ink/70 leading-relaxed mb-6">
                Koranen har alltid förts vidare från lärare till elev. Hos oss lär du dig av kvinnor som själva
                har studerat hos lärare, med en kunskapskedja – sanad – som går hela vägen tillbaka.
              </p>
              <Link href="/om-oss" className="font-medium link-underline text-brand">
                Läs mer om oss
              </Link>
            </div>
            <ul className="divide-y divide-sand">
              {teachers.map((t) => (
                <li key={t.name} className="flex gap-6 py-8 first:pt-0 last:pb-0">
                  <ArchBadge initials={t.initials} />
                  <div>
                    <h3 className="font-serif text-2xl mb-1">{t.name}</h3>
                    <p className="text-sm font-medium mb-3 text-brand">{t.title}</p>
                    <p className="text-ink/70 leading-relaxed">{t.summary}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Vad du lär dig */}
        <section className="bg-parchment">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-12 max-w-xl">Vad du lär dig</h2>
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
              {disciplines.map((d) => (
                <div key={d.title} className="border-t-2 pt-6 border-brand">
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <h3 className="font-serif text-2xl">{d.title}</h3>
                    <span dir="rtl" lang="ar" className="font-arabic text-3xl text-gold-deep">{d.arabic}</span>
                  </div>
                  <p className="text-ink/70 leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-12 text-ink/70">
              Kurser finns för nybörjare och för dig som redan läser.{" "}
              <Link href="/kurser" className="font-medium link-underline text-brand">
                Se nivåer, tider och priser
              </Link>
            </p>
          </div>
        </section>

        {/* Så kommer du igång + portal */}
        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-10">Så kommer du igång</h2>
              <ol className="space-y-8">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-5">
                    <span className="font-serif text-4xl leading-none w-8 shrink-0 text-gold-deep">{i + 1}</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{s.title}</h3>
                      <p className="text-ink/70 leading-relaxed">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <div className="bg-white rounded-2xl border border-sand p-6 sm:p-8 shadow-[0_1px_0_rgba(35,27,43,0.04)]">
                <p className="text-xs tracking-widest uppercase text-ink/50 mb-5">I din elevportal</p>
                <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-sand">
                  <div>
                    <p className="text-sm text-ink/60">Tisdag 18:00</p>
                    <p className="font-semibold">Nybörjargruppen med Nabila</p>
                  </div>
                  <span className="text-sm font-semibold text-white px-4 py-2 rounded-full shrink-0 bg-brand">
                    Gå till lektion
                  </span>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <p className="text-sm font-semibold text-gold-deep mb-1">Till nästa gång</p>
                  <p className="text-ink/80 mb-4">Memorera vers 31–35. Öva uttalet av qalqalah-bokstäverna.</p>
                  <p className="text-sm text-ink/60">Vi slutade vid: Al-Baqarah, vers 25–30</p>
                </div>
              </div>
              <p className="text-ink/70 leading-relaxed mt-6">
                I portalen ser du din läxa, var ni slutade och nästa lektion. Där skriver du också till din lärare
                och hanterar din prenumeration.{" "}
                <Link href="/logga-in" className="font-medium link-underline text-brand">
                  Logga in
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* Vanliga frågor */}
        <section className="border-t border-sand/70">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-8">Vanliga frågor</h2>
            <div className="divide-y divide-sand border-y border-sand">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="py-5 cursor-pointer font-semibold flex items-center justify-between gap-4 list-none">
                    {faq.q}
                    <span className="text-2xl leading-none transition-transform group-open:rotate-45 text-brand" aria-hidden>+</span>
                  </summary>
                  <p className="pb-5 text-ink/70 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
            <Link href="/kurser#faq" className="inline-block mt-6 font-medium link-underline text-brand">
              Fler frågor och svar
            </Link>
          </div>
        </section>

        {/* Avslutning */}
        <section className="bg-plum text-ivory">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center">
            <ArchMark className="w-8 h-12 mx-auto mb-6" color="#D9B56B" />
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">Börja där du är</h2>
            <p className="text-ivory/80 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              Du behöver inte kunna något i förväg. Skicka en ansökan, så hjälper läraren dig att hitta rätt grupp.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link
                href="/kurser"
                className="inline-flex items-center justify-center text-base font-semibold text-plum bg-gold-light px-7 py-3.5 rounded-full transition-colors hover:bg-gold-soft active:translate-y-px"
              >
                Se kurser & ansök
              </Link>
              <Link href="/kontakt" className="font-medium text-ivory underline underline-offset-4 decoration-gold-light/60 hover:decoration-current transition-colors">
                Har du frågor? Kontakta oss
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
