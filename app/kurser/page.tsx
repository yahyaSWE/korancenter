"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArchMark, PageHeader } from "@/components/Arch";
import { createClient } from "@/lib/supabase/client";

type CourseData = {
  id: string;
  title: string;
  description: string | null;
  level: string | null;
  price_sek: number;
  duration_weeks: number | null;
  sessions_per_week: number;
  max_participants: number | null;
  enrolled_count: number;
  weekly_schedule: Array<{ enabled: boolean; time: string }> | null;
};

const DAY_NAMES_FULL = ["Måndagar", "Tisdagar", "Onsdagar", "Torsdagar", "Fredagar", "Lördagar", "Söndagar"];

function formatSchedule(sched: CourseData["weekly_schedule"]): string | null {
  if (!Array.isArray(sched)) return null;
  const enabled = sched
    .map((d, i) => (d?.enabled ? { day: DAY_NAMES_FULL[i], time: d.time } : null))
    .filter((x): x is { day: string; time: string } => x !== null);
  if (enabled.length === 0) return null;
  // Gruppera dagar med samma tid: "Måndagar & Torsdagar 18:00"
  const byTime = new Map<string, string[]>();
  for (const { day, time } of enabled) {
    if (!byTime.has(time)) byTime.set(time, []);
    byTime.get(time)!.push(day);
  }
  return Array.from(byTime.entries())
    .map(([time, days]) => `${days.join(" & ")} kl. ${time}`)
    .join(" · ");
}

type ApplicationForm = {
  name: string;
  email: string;
  phone: string;
  address: string;
  postal_code: string;
  city: string;
  experience: string;
};

const LEVEL_LABELS: Record<string, string> = {
  beginner: "Nybörjare",
  intermediate: "Mellannivå",
  advanced: "Avancerad",
};

/** Nivåerna får var sin färg – alltid tillsammans med texten, aldrig färg ensam. */
const LEVEL_CHIP: Record<string, string> = {
  beginner: "bg-brand-soft text-brand",
  intermediate: "bg-gold-soft text-gold-deep",
  advanced: "bg-plum text-ivory",
};

const faqs = [
  { q: "Hur sker undervisningen?", a: "All undervisning sker online via videosamtal (Google Meet eller Zoom). Du behöver bara en dator, surfplatta eller telefon med kamera och mikrofon." },
  { q: "Vad händer om jag missar en lektion?", a: "Om man missar en lektion kan man ta del av det man har missat via elevsidan." },
  { q: "Vad händer om läraren måste ställa in en lektion?", a: "Läraren kommer försöka ersätta lektionen på annan tid." },
  { q: "Kan man ansöka till en fullsatt kurs?", a: "Ja. Ansökan visas som väntande hos läraren, som kan utöka gruppen med en plats eller hänvisa dig till en annan passande grupp." },
  { q: "Är kurserna för alla åldrar?", a: "Ja, vi tar emot elever från 11 år och uppåt. Barn och unga undervisas med anpassad pedagogik." },
  { q: "Hur betalar jag?", a: "Betalning sker månadsvis i förväg. Vi fakturerar via Stripe och du kan betala med kort (Visa/Mastercard) eller Klarna." },
  { q: "Jag har inte fått något mejl om min ansökan?", a: "Kolla din skräppost eller spam-mapp – mejlet om att din ansökan är godkänd hamnar ibland där. Markera det gärna som \"inte skräppost\" så hamnar framtida mejl från oss i inkorgen." },
  { q: "Vad händer om man vill avsluta sina studier?", a: "Du kan avsluta prenumerationen när som helst i din elevportal. Du behåller tillgången till kursen månaden ut, och redan betalda avgifter återbetalas inte." },
];

function SpotsBar({ enrolled, max }: { enrolled: number; max: number | null }) {
  if (!max) return null;
  const pct  = Math.min((enrolled / max) * 100, 100);
  const left = max - enrolled;
  const full = left <= 0;
  const low  = left > 0 && left <= 3;

  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-ink/60">{enrolled} av {max} platser bokade</span>
        <span className={`font-semibold ${full ? "text-red-700" : low ? "text-amber-700" : "text-brand"}`}>
          {full ? "Fullbokad" : low ? `${left} ${left === 1 ? "plats" : "platser"} kvar` : `${left} platser lediga`}
        </span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-sand/60 overflow-hidden">
        <div className={`h-full rounded-full transition-all ${full ? "bg-red-600" : low ? "bg-amber-500" : "bg-brand"}`}
          style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function ApplyButton({ course, enrolledIds, appliedIds, onApply }: {
  course: CourseData;
  enrolledIds: Set<string>;
  appliedIds: Set<string>;
  onApply: (course: CourseData) => void;
}) {
  const isFull     = course.max_participants !== null && course.enrolled_count >= course.max_participants;
  const isEnrolled = enrolledIds.has(course.id);
  const hasApplied = appliedIds.has(course.id);

  if (isEnrolled) {
    return <div className="w-full text-center font-semibold py-3 rounded-full bg-green-50 text-green-700 text-sm">✓ Godkänd & anmäld</div>;
  }
  if (hasApplied) {
    return <div className="w-full text-center font-semibold py-3 rounded-full bg-brand-soft text-brand text-sm">✓ Ansökan skickad – väntar på svar</div>;
  }
  if (isFull) {
    return (
      <button onClick={() => onApply(course)}
        className="block w-full text-center font-semibold py-3 rounded-full border-2 border-brand text-brand transition-colors hover:bg-brand-soft">
        Ansök till kön
      </button>
    );
  }
  return (
    <button onClick={() => onApply(course)}
      className="block w-full text-center font-semibold py-3 rounded-full bg-brand text-white transition-colors hover:bg-brand-dark active:translate-y-px">
      Ansök nu
    </button>
  );
}

const inputCls = "w-full bg-white border border-sand rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";
const labelCls = "block text-sm font-medium text-ink/70 mb-1";

const emptyApplication: ApplicationForm = { name: "", email: "", phone: "", address: "", postal_code: "", city: "", experience: "" };

export default function Kurser() {
  const [courses, setCourses]         = useState<CourseData[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<Set<string>>(new Set());
  const [appliedIds, setAppliedIds]   = useState<Set<string>>(new Set());
  const [loading, setLoading]         = useState(true);
  const [loadError, setLoadError]     = useState(false);
  const [openFaq, setOpenFaq]         = useState<number | null>(null);
  const [toast, setToast]             = useState("");

  // Application modal
  const [applyCourse, setApplyCourse]   = useState<CourseData | null>(null);
  const [appForm, setAppForm]           = useState<ApplicationForm>(emptyApplication);
  const [appLoading, setAppLoading]     = useState(false);
  const [appDone, setAppDone]           = useState(false);

  // Lås bakgrundsscroll när en modal är öppen
  useEffect(() => {
    if (applyCourse) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setApplyCourse(null); };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = original;
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [applyCourse]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/courses");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Kunde inte hämta kurser:", err);
        setLoadError(true);
        setLoading(false);
        return;
      }

      // Inloggning är bara ett tillägg – ett fel här får inte blockera kurslistan.
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: enr } = await supabase
            .from("enrollments").select("course_id")
            .eq("student_id", user.id).neq("payment_status", "cancelled");
          setEnrolledIds(new Set((enr ?? []).map((e) => e.course_id)));
        }
      } catch (err) {
        console.error("Kunde inte hämta inskrivningar:", err);
      }
      setLoading(false);
    })();
  }, []);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 4000); };

  const openApply = (course: CourseData) => {
    setApplyCourse(course);
    setAppForm(emptyApplication);
    setAppDone(false);
  };

  const submitApplication = async () => {
    if (!applyCourse) return;
    if (!appForm.name || !appForm.email || !appForm.phone || !appForm.address || !appForm.postal_code || !appForm.city) {
      showToast("Fyll i alla obligatoriska fält (*).");
      return;
    }
    setAppLoading(true);
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course_id: applyCourse.id, ...appForm }),
    });
    const data = await res.json();
    setAppLoading(false);
    if (res.ok) {
      setAppDone(true);
      setAppliedIds((prev) => new Set([...prev, applyCourse.id]));
    } else {
      showToast(data.error ?? "Något gick fel.");
    }
  };

  const isFullCourse = (c: CourseData) => c.max_participants !== null && c.enrolled_count >= c.max_participants;

  return (
    <>
      <Navbar />
      {toast && (
        <div role="status" aria-live="polite" className="fixed top-4 right-4 z-50 bg-ink text-ivory text-sm font-medium px-5 py-3 rounded-xl shadow-lg max-w-sm">
          {toast}
        </div>
      )}

      {/* Ansökningsmodal */}
      {applyCourse && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-ink/50"
          onClick={(e) => { if (e.target === e.currentTarget) setApplyCourse(null); }}
        >
          <div className="min-h-full flex items-center justify-center p-4 sm:p-6">
            <div role="dialog" aria-modal="true" aria-labelledby="ansok-rubrik" className="bg-ivory text-ink rounded-2xl shadow-2xl w-full max-w-md flex flex-col my-4 max-h-[calc(100vh-2rem)] overflow-hidden">
              <div className="px-6 py-5 border-b border-sand flex items-start justify-between gap-3 shrink-0">
                <div>
                  <h2 id="ansok-rubrik" className="font-serif text-2xl leading-tight">
                    {isFullCourse(applyCourse) ? "Ansök till kön" : "Ansök"} – {applyCourse.title}
                  </h2>
                  <p className="text-sm text-ink/60 mt-1">
                    {isFullCourse(applyCourse)
                      ? "Kursen är fullbokad. Din ansökan hamnar som väntande hos läraren."
                      : "Fyll i dina uppgifter så granskar läraren din ansökan."}
                  </p>
                </div>
                <button
                  onClick={() => setApplyCourse(null)}
                  aria-label="Stäng"
                  className="text-ink/50 hover:text-ink -mr-1"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

            {appDone ? (
              <div className="px-6 py-10 text-center overflow-y-auto">
                <ArchMark className="w-8 h-12 mx-auto mb-4" />
                <p className="font-serif text-2xl mb-2">Ansökan skickad</p>
                <p className="text-ink/70 mb-5">
                  {isFullCourse(applyCourse)
                    ? "Läraren kan nu utöka gruppen med en plats eller hänvisa dig till en annan grupp. Du får svar via e-post."
                    : "Du får svar via e-post när läraren granskat din ansökan."}
                </p>
                <div className="rounded-xl p-4 mb-5 text-sm bg-amber-50 border border-amber-200 text-left">
                  <p className="font-semibold mb-0.5 text-amber-900">Håll utkik i skräpposten</p>
                  <p className="text-amber-800">Vårt mejl med besked och betalningslänk kan hamna i skräppost eller spam. Hittar du det inte i inkorgen, kolla där och markera det som &quot;inte skräppost&quot;.</p>
                </div>
                <p className="text-sm text-ink/60 mb-6">Vid godkännande faktureras <strong>månadsvis i förväg</strong> ({(applyCourse.price_sek / 100).toLocaleString("sv-SE")} kr/mån).</p>
                <button onClick={() => setApplyCourse(null)} className="text-sm font-medium link-underline">Stäng</button>
              </div>
            ) : (
              <div className="px-6 py-5 space-y-4 overflow-y-auto">
                {isFullCourse(applyCourse) && (
                  <div className="rounded-xl p-4 text-sm bg-amber-50 border border-amber-200">
                    <p className="font-semibold mb-1 text-amber-900">Kursen är fullbokad</p>
                    <p className="text-amber-800">Ansökan visas som <strong>Väntar</strong> hos läraren. Läraren kan utöka gruppen eller hänvisa dig till en annan grupp.</p>
                  </div>
                )}
                <div className="rounded-xl p-4 text-sm bg-parchment">
                  <p className="font-semibold mb-1 text-brand">Betalning</p>
                  <p className="text-ink/75">Vid godkänd ansökan faktureras <strong>månadsvis i förväg</strong> ({(applyCourse.price_sek / 100).toLocaleString("sv-SE")} kr/mån = ca {applyCourse.sessions_per_week * 4} lektioner).</p>
                </div>
                <div>
                  <label htmlFor="ansok-namn" className={labelCls}>Namn *</label>
                  <input id="ansok-namn" autoComplete="name" value={appForm.name} onChange={(e) => setAppForm(p => ({ ...p, name: e.target.value }))}
                    className={inputCls} placeholder="Ditt fullständiga namn" />
                </div>
                <div>
                  <label htmlFor="ansok-epost" className={labelCls}>E-post *</label>
                  <input id="ansok-epost" autoComplete="email" type="email" value={appForm.email} onChange={(e) => setAppForm(p => ({ ...p, email: e.target.value }))}
                    className={inputCls} placeholder="din@email.se" />
                </div>
                <div>
                  <label htmlFor="ansok-telefon" className={labelCls}>Telefonnummer *</label>
                  <input id="ansok-telefon" autoComplete="tel" type="tel" value={appForm.phone} onChange={(e) => setAppForm(p => ({ ...p, phone: e.target.value }))}
                    className={inputCls} placeholder="070-123 45 67" />
                </div>
                <div>
                  <label htmlFor="ansok-adress" className={labelCls}>Gatuadress *</label>
                  <input id="ansok-adress" autoComplete="street-address" value={appForm.address} onChange={(e) => setAppForm(p => ({ ...p, address: e.target.value }))}
                    className={inputCls} placeholder="Storgatan 1" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="ansok-postnummer" className={labelCls}>Postnummer *</label>
                    <input id="ansok-postnummer" autoComplete="postal-code" value={appForm.postal_code} onChange={(e) => setAppForm(p => ({ ...p, postal_code: e.target.value }))}
                      className={inputCls} placeholder="123 45" />
                  </div>
                  <div>
                    <label htmlFor="ansok-ort" className={labelCls}>Ort *</label>
                    <input id="ansok-ort" autoComplete="address-level2" value={appForm.city} onChange={(e) => setAppForm(p => ({ ...p, city: e.target.value }))}
                      className={inputCls} placeholder="Stockholm" />
                  </div>
                </div>
                <div>
                  <label htmlFor="ansok-erfarenhet" className={labelCls}>Beskriv din erfarenhet av Koranen</label>
                  <textarea id="ansok-erfarenhet" value={appForm.experience} onChange={(e) => setAppForm(p => ({ ...p, experience: e.target.value }))}
                    className={`${inputCls} resize-none`}
                    rows={3} placeholder="T.ex. Jag är nybörjare, kan läsa lite arabiska men aldrig läst Koranen..." />
                </div>
                <div className="flex gap-3 pt-1">
                  <button onClick={() => setApplyCourse(null)}
                    className="flex-1 py-2.5 rounded-full border border-sand text-sm font-medium text-ink/70 hover:bg-parchment">
                    Avbryt
                  </button>
                  <button onClick={submitApplication} disabled={appLoading}
                    className="flex-1 py-2.5 rounded-full text-sm font-semibold text-white bg-brand disabled:opacity-60 hover:bg-brand-dark active:translate-y-px">
                    {appLoading ? "Skickar..." : "Skicka ansökan"}
                  </button>
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 bg-ivory text-ink">
        <PageHeader
          eyebrow="Kurser & priser"
          title="Hitta en grupp som passar dig"
          lead="Välj kurs efter nivå och tid. Du betalar månadsvis och kan avsluta när du vill."
        />

        {/* Kurser */}
        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl border border-sand h-96 animate-pulse" />
                ))}
              </div>
            ) : loadError ? (
              <div className="text-center py-16">
                <ArchMark className="w-8 h-12 mx-auto mb-4" />
                <p className="font-serif text-2xl mb-2">Kurserna gick inte att visa just nu</p>
                <p className="text-ink/70 mb-6">Ladda om sidan om en stund. Kvarstår problemet kan du mejla oss.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                  <button onClick={() => window.location.reload()}
                    className="font-semibold text-white bg-brand px-6 py-3 rounded-full transition-colors hover:bg-brand-dark active:translate-y-px">
                    Ladda om
                  </button>
                  <a href="mailto:info@korancenter.se" className="font-medium link-underline">
                    info@korancenter.se
                  </a>
                </div>
              </div>
            ) : courses.length === 0 ? (
              <div className="text-center py-16">
                <ArchMark className="w-8 h-12 mx-auto mb-4" />
                <p className="font-serif text-2xl mb-2">Inga öppna kurser just nu</p>
                <p className="text-ink/70">
                  <Link href="/kontakt" className="font-medium text-brand link-underline">
                    Kontakta oss
                  </Link>{" "}
                  så hör vi av oss när en ny grupp startar.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                {courses.map((course) => {
                  const schedule = formatSchedule(course.weekly_schedule);
                  return (
                    <article key={course.id} className="bg-white rounded-2xl border border-sand p-7 sm:p-8">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${LEVEL_CHIP[course.level ?? ""] ?? "bg-parchment text-ink/80"}`}>
                          {course.level ? (LEVEL_LABELS[course.level] ?? course.level) : "Kurs"}
                        </span>
                        {isFullCourse(course) && (
                          <span className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                            Fullbokad
                          </span>
                        )}
                      </div>

                      <h2 className="font-serif text-2xl leading-tight mb-4">{course.title}</h2>
                      {course.description && (
                        <ul className="text-ink/70 leading-relaxed mb-6 space-y-2">
                          {course.description
                            .split(/\s*-\s+/)
                            .map((s) => s.trim())
                            .filter(Boolean)
                            .map((item, i) => (
                              <li key={i} className="flex gap-3">
                                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden />
                                <span>{item}</span>
                              </li>
                            ))}
                        </ul>
                      )}

                      <div className="border-t border-sand pt-5 mb-5">
                        <p className="mb-1">
                          <span className="font-serif text-4xl">{(course.price_sek / 100).toLocaleString("sv-SE")}</span>
                          <span className="text-ink/60 ml-1">kr/mån</span>
                        </p>
                        <p className="text-sm text-ink/60">
                          {course.sessions_per_week} {course.sessions_per_week === 1 ? "lektion" : "lektioner"} i veckan
                          {course.duration_weeks ? ` · ${course.duration_weeks} veckor` : ""}
                        </p>
                        {schedule && <p className="text-sm font-medium text-ink/80 mt-2">{schedule}</p>}
                      </div>

                      <SpotsBar enrolled={course.enrolled_count} max={course.max_participants} />

                      <ApplyButton
                        course={course}
                        enrolledIds={enrolledIds}
                        appliedIds={appliedIds}
                        onApply={openApply}
                      />
                    </article>
                  );
                })}
              </div>
            )}
            <p className="text-sm text-ink/60 mt-10">
              Betalning sker säkert via Stripe (Visa/Mastercard) eller Klarna. Fakturering månadsvis i förväg.
            </p>
          </div>
        </section>

        {/* Vanliga frågor */}
        <section id="faq" className="bg-parchment scroll-mt-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-8">Vanliga frågor</h2>
            <div className="divide-y divide-sand border-y border-sand">
              {faqs.map((faq, i) => (
                <div key={i}>
                  <button
                    className="w-full flex items-center justify-between gap-4 py-5 text-left font-semibold"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    {faq.q}
                    <span className={`text-2xl leading-none text-brand transition-transform ${openFaq === i ? "rotate-45" : ""}`} aria-hidden>+</span>
                  </button>
                  {openFaq === i && (
                    <p className="pb-5 text-ink/70 leading-relaxed">{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
