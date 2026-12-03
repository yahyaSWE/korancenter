"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArchMark, PageHeader } from "@/components/Arch";

export default function Kontakt() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/resend/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const fieldCls = "w-full bg-white px-4 py-2.5 rounded-lg border border-sand text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";
  const labelCls = "block text-sm font-medium text-ink/70 mb-1.5";

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-ivory text-ink">
        <PageHeader
          eyebrow="Kontakt"
          title="Hör av dig"
          lead="Har du frågor om kurser, nivåer eller betalning? Skriv till oss – vi svarar inom ett dygn."
        />

        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20 items-start">
            {/* Kontaktuppgifter */}
            <div>
              <h2 className="font-serif text-2xl mb-6">Kontaktuppgifter</h2>
              <dl className="divide-y divide-sand border-y border-sand">
                <div className="py-4">
                  <dt className="text-sm text-ink/60 mb-0.5">E-post</dt>
                  <dd>
                    <a href="mailto:info@korancenter.se" className="font-medium text-brand link-underline">
                      info@korancenter.se
                    </a>
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-sm text-ink/60 mb-0.5">Svarstid</dt>
                  <dd className="font-medium">Inom 24 timmar</dd>
                </div>
                <div className="py-4">
                  <dt className="text-sm text-ink/60 mb-0.5">Undervisning</dt>
                  <dd className="font-medium">Helt online, via videosamtal</dd>
                </div>
              </dl>
              <p className="text-ink/70 leading-relaxed mt-6">
                Vill du börja läsa? Du kan också gå direkt till{" "}
                <Link href="/kurser" className="font-medium text-brand link-underline">
                  kurserna
                </Link>{" "}
                och skicka en ansökan.
              </p>
            </div>

            {/* Kontaktformulär */}
            <div className="bg-white rounded-2xl border border-sand p-7 sm:p-9">
              <h2 className="font-serif text-2xl mb-6">Skicka ett meddelande</h2>

              {status === "success" ? (
                <div className="text-center py-10">
                  <ArchMark className="w-8 h-12 mx-auto mb-4" />
                  <h3 className="font-serif text-2xl mb-2">Tack för ditt meddelande</h3>
                  <p className="text-ink/70">Vi återkommer inom 24 timmar. Titta gärna i skräpposten om svaret dröjer.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="kontakt-namn" className={labelCls}>Namn</label>
                      <input
                        id="kontakt-namn"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Ditt namn"
                        className={fieldCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="kontakt-epost" className={labelCls}>E-post</label>
                      <input
                        id="kontakt-epost"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="din@epost.se"
                        className={fieldCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="kontakt-amne" className={labelCls}>Ämne</label>
                    <select
                      id="kontakt-amne"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      required
                      className={fieldCls}
                    >
                      <option value="">Välj ett ämne</option>
                      <option value="Fråga om kurs">Fråga om kurs</option>
                      <option value="Betalningsfråga">Betalningsfråga</option>
                      <option value="Teknisk support">Teknisk support</option>
                      <option value="Övrigt">Övrigt</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="kontakt-meddelande" className={labelCls}>Meddelande</label>
                    <textarea
                      id="kontakt-meddelande"
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Berätta gärna lite om dig och vad du är intresserad av..."
                      rows={5}
                      className={`${fieldCls} resize-none`}
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-red-700 text-sm">
                      Något gick fel. Försök igen eller mejla oss direkt på info@korancenter.se.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-3 rounded-full font-semibold text-white bg-brand transition-colors hover:bg-brand-dark active:translate-y-px disabled:opacity-60"
                  >
                    {status === "loading" ? "Skickar..." : "Skicka meddelande"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
