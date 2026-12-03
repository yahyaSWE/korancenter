import { Resend } from "resend";

const FROM = process.env.RESEND_FROM ?? "Korancenter <noreply@korancenter.se>";

function getResend() {
  if (!process.env.RESEND_API_KEY) return null;
  return new Resend(process.env.RESEND_API_KEY);
}

export async function sendNewApplicationEmail({
  toEmail,
  toName,
  applicantName,
  applicantEmail,
  courseName,
  applicationId,
}: {
  toEmail: string;
  toName: string;
  applicantName: string;
  applicantEmail: string;
  courseName: string;
  applicationId: string;
}) {
  const resend = getResend();
  if (!resend) return;

  await resend.emails.send({
    from: FROM,
    to: toEmail,
    subject: `Ny ansökan till ${courseName}`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto">
        <h2 style="color:#7B3FB0">Ny ansökan mottagen</h2>
        <p>Hej ${toName},</p>
        <p><strong>${applicantName}</strong> (${applicantEmail}) har ansökt till kursen <strong>${courseName}</strong>.</p>
        <p>Logga in på din portal för att granska ansökan.</p>
        <a href="${process.env.NEXT_PUBLIC_SITE_URL ?? "https://korancenter.se"}/larare/ansokningar"
           style="display:inline-block;margin-top:12px;padding:10px 20px;background:#7B3FB0;color:white;border-radius:8px;text-decoration:none;font-weight:600">
          Granska ansökan
        </a>
        <p style="margin-top:24px;color:#999;font-size:12px">Ansöknings-ID: ${applicationId}</p>
      </div>
    `,
  });
}

export async function sendPasswordResetEmail({
  toEmail,
  resetLink,
}: {
  toEmail: string;
  resetLink: string;
}) {
  const resend = getResend();
  if (!resend) return;

  await resend.emails.send({
    from: FROM,
    to: toEmail,
    subject: "Återställ ditt lösenord – Korancenter",
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto">
        <div style="background:linear-gradient(135deg,#5C2D8A,#7B3FB0);padding:32px;border-radius:12px 12px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:22px">Korancenter</h1>
          <p style="color:rgba(255,255,255,0.85);margin:6px 0 0">Återställ ditt lösenord</p>
        </div>
        <div style="padding:28px;background:#fff;border:1px solid #eee;border-radius:0 0 12px 12px">
          <p style="color:#555;line-height:1.6">
            Klicka på knappen nedan för att välja ett nytt lösenord till ditt konto. Länken är giltig i 24 timmar.
          </p>
          <div style="text-align:center;margin:28px 0">
            <a href="${resetLink}"
               style="display:inline-block;background:#7B3FB0;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold">
              Välj nytt lösenord
            </a>
          </div>
          <p style="color:#999;font-size:12px;line-height:1.6">
            Om du inte begärde en lösenordsåterställning kan du ignorera detta mejl — ditt lösenord ändras inte förrän du klickar på länken och väljer ett nytt.
          </p>
          <p style="color:#999;font-size:12px;text-align:center;margin-top:24px">
            <strong>Korancenter</strong> · info@korancenter.se
          </p>
        </div>
      </div>
    `,
  });
}

export async function sendEnrollmentActivatedEmail({
  toEmails,
  studentName,
  studentEmail,
  courseName,
}: {
  toEmails: string[];
  studentName: string;
  studentEmail: string;
  courseName: string;
}) {
  const resend = getResend();
  if (!resend || toEmails.length === 0) return;

  await resend.emails.send({
    from: FROM,
    to: toEmails,
    subject: `Ny aktiv elev – ${studentName} (${courseName})`,
    html: `
      <div style="font-family:sans-serif;max-width:540px;margin:0 auto">
        <div style="background:linear-gradient(135deg,#5C2D8A,#7B3FB0);padding:28px;border-radius:12px 12px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:20px">Korancenter</h1>
          <p style="color:rgba(255,255,255,0.85);margin:6px 0 0;font-size:14px">Ny aktiv elev</p>
        </div>
        <div style="padding:24px;background:#fff;border:1px solid #eee;border-radius:0 0 12px 12px">
          <p style="color:#555;line-height:1.6;margin-top:0">
            En elev har slutfört sin betalning och är nu aktiv i kursen.
          </p>
          <div style="background:#F9F5FF;border:1px solid #E9D5FF;border-radius:10px;padding:18px;margin:18px 0">
            <table style="width:100%;font-size:14px">
              <tr>
                <td style="color:#666;padding:4px 0;width:90px">Elev</td>
                <td style="color:#1A1520;font-weight:600">${studentName}</td>
              </tr>
              <tr>
                <td style="color:#666;padding:4px 0">E-post</td>
                <td style="color:#1A1520"><a href="mailto:${studentEmail}" style="color:#7B3FB0;text-decoration:none">${studentEmail}</a></td>
              </tr>
              <tr>
                <td style="color:#666;padding:4px 0">Kurs</td>
                <td style="color:#1A1520;font-weight:600">${courseName}</td>
              </tr>
            </table>
          </div>
          <p style="color:#555;font-size:13px;line-height:1.6">
            Eleven har nu tillgång till kursens lektionsrum, schema och meddelandefunktionen.
          </p>
          <p style="color:#999;font-size:12px;text-align:center;margin-top:20px">
            <strong>Korancenter</strong>
          </p>
        </div>
      </div>
    `,
  });
}

export async function sendStudentEnrollmentConfirmationEmail({
  toEmail,
  studentName,
  courseName,
  nextLesson,
}: {
  toEmail: string;
  studentName: string;
  courseName: string;
  nextLesson: { dateLabel: string; time: string } | null;
}) {
  const resend = getResend();
  if (!resend) throw new Error("RESEND_API_KEY saknas");

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://korancenter.se").replace(/\/$/, "");
  const nextLessonRow = nextLesson
    ? `<tr>
        <td style="color:#666;padding:5px 0;width:110px">Nästa lektion</td>
        <td style="color:#1A1520;font-weight:600;text-transform:capitalize">${nextLesson.dateLabel} kl. ${nextLesson.time}</td>
      </tr>`
    : `<tr>
        <td style="color:#666;padding:5px 0;width:110px">Nästa lektion</td>
        <td style="color:#1A1520;font-weight:600">Se aktuellt schema i elevportalen</td>
      </tr>`;

  const { error } = await resend.emails.send({
    from: FROM,
    to: toEmail,
    subject: `Välkommen till ${courseName} – din kursplats är aktiverad`,
    html: `
      <div style="font-family:sans-serif;max-width:540px;margin:0 auto">
        <div style="background:linear-gradient(135deg,#5C2D8A,#7B3FB0);padding:32px;border-radius:12px 12px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:22px">Korancenter</h1>
          <p style="color:rgba(255,255,255,0.88);margin:6px 0 0">Din kursplats är aktiverad</p>
        </div>
        <div style="padding:28px;background:#fff;border:1px solid #eee;border-radius:0 0 12px 12px">
          <h2 style="color:#1A1520;margin-top:0">Assalamu alaikum, ${studentName}!</h2>
          <p style="color:#555;line-height:1.6">
            Vi har tagit emot din betalning och du är nu inskriven i kursen.
          </p>
          <div style="background:#F9F5FF;border:1px solid #E9D5FF;border-radius:10px;padding:18px;margin:20px 0">
            <table style="width:100%;font-size:14px">
              <tr>
                <td style="color:#666;padding:5px 0;width:110px">Kurs</td>
                <td style="color:#1A1520;font-weight:600">${courseName}</td>
              </tr>
              ${nextLessonRow}
            </table>
          </div>
          <p style="color:#555;line-height:1.6">
            Logga in i elevportalen för att se ditt schema. Där hittar du också länken till lektionen under <strong>Översikt</strong> och <strong>Schema</strong>.
          </p>
          <div style="text-align:center;margin:28px 0">
            <a href="${siteUrl}/logga-in"
               style="display:inline-block;background:#7B3FB0;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:600">
              Logga in i elevportalen
            </a>
          </div>
          <p style="color:#999;font-size:12px;text-align:center;margin-top:24px">
            Frågor? Kontakta oss på <a href="mailto:info@korancenter.se" style="color:#7B3FB0">info@korancenter.se</a><br/>
            <strong>Korancenter</strong>
          </p>
        </div>
      </div>
    `,
  });
  if (error) throw new Error(`Kunde inte skicka inskrivningsbekräftelse: ${error.message}`);
}

export async function sendEnrollmentCancelledEmail({
  toEmails,
  studentName,
  studentEmail,
  courseName,
  endsAt,
}: {
  toEmails: string[];
  studentName: string;
  studentEmail: string;
  courseName: string;
  endsAt?: string | null;
}) {
  const resend = getResend();
  if (!resend || toEmails.length === 0) return;

  const endDateStr = endsAt
    ? new Date(endsAt).toLocaleDateString("sv-SE", { day: "numeric", month: "long", year: "numeric" })
    : null;
  const intro = endDateStr
    ? `Eleven har sagt upp sin prenumeration. Tillgången gäller fram till <strong>${endDateStr}</strong>, därefter inaktiveras kursen automatiskt.`
    : `Elevens prenumeration är nu avslutad och de har inte längre tillgång till kursen.`;

  await resend.emails.send({
    from: FROM,
    to: toEmails,
    subject: `Avslutad prenumeration – ${studentName} (${courseName})`,
    html: `
      <div style="font-family:sans-serif;max-width:540px;margin:0 auto">
        <div style="background:linear-gradient(135deg,#92400E,#F59E0B);padding:28px;border-radius:12px 12px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:20px">Korancenter</h1>
          <p style="color:rgba(255,255,255,0.9);margin:6px 0 0;font-size:14px">Avslutad prenumeration</p>
        </div>
        <div style="padding:24px;background:#fff;border:1px solid #eee;border-radius:0 0 12px 12px">
          <p style="color:#555;line-height:1.6;margin-top:0">${intro}</p>
          <div style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:10px;padding:18px;margin:18px 0">
            <table style="width:100%;font-size:14px">
              <tr><td style="color:#666;padding:4px 0;width:90px">Elev</td><td style="color:#1A1520;font-weight:600">${studentName}</td></tr>
              <tr><td style="color:#666;padding:4px 0">E-post</td><td><a href="mailto:${studentEmail}" style="color:#7B3FB0;text-decoration:none">${studentEmail}</a></td></tr>
              <tr><td style="color:#666;padding:4px 0">Kurs</td><td style="color:#1A1520;font-weight:600">${courseName}</td></tr>
              ${endDateStr ? `<tr><td style="color:#666;padding:4px 0">Aktiv till</td><td style="color:#1A1520">${endDateStr}</td></tr>` : ""}
            </table>
          </div>
          <p style="color:#999;font-size:12px;text-align:center;margin-top:20px"><strong>Korancenter</strong></p>
        </div>
      </div>
    `,
  });
}

export async function sendPaymentFailedEmail({
  toEmails,
  studentName,
  studentEmail,
  courseName,
}: {
  toEmails: string[];
  studentName: string;
  studentEmail: string;
  courseName: string;
}) {
  const resend = getResend();
  if (!resend || toEmails.length === 0) return;

  await resend.emails.send({
    from: FROM,
    to: toEmails,
    subject: `⚠️ Misslyckad betalning – ${studentName} (${courseName})`,
    html: `
      <div style="font-family:sans-serif;max-width:540px;margin:0 auto">
        <div style="background:linear-gradient(135deg,#991B1B,#DC2626);padding:28px;border-radius:12px 12px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:20px">Korancenter</h1>
          <p style="color:rgba(255,255,255,0.9);margin:6px 0 0;font-size:14px">Misslyckad betalning</p>
        </div>
        <div style="padding:24px;background:#fff;border:1px solid #eee;border-radius:0 0 12px 12px">
          <p style="color:#555;line-height:1.6;margin-top:0">
            En elevs återkommande betalning har misslyckats. Stripe gör automatiskt nya försök under de närmaste dagarna.
            Om alla försök misslyckas inaktiveras prenumerationen automatiskt.
          </p>
          <div style="background:#FEF2F2;border:1px solid #FECACA;border-radius:10px;padding:18px;margin:18px 0">
            <table style="width:100%;font-size:14px">
              <tr><td style="color:#666;padding:4px 0;width:90px">Elev</td><td style="color:#1A1520;font-weight:600">${studentName}</td></tr>
              <tr><td style="color:#666;padding:4px 0">E-post</td><td><a href="mailto:${studentEmail}" style="color:#7B3FB0;text-decoration:none">${studentEmail}</a></td></tr>
              <tr><td style="color:#666;padding:4px 0">Kurs</td><td style="color:#1A1520;font-weight:600">${courseName}</td></tr>
            </table>
          </div>
          <p style="color:#666;font-size:13px;line-height:1.6">
            Tips: kontakta eleven om problemet kvarstår. Eleven kan uppdatera sitt kort genom att starta en ny betalning från sin elevportal.
          </p>
          <p style="color:#999;font-size:12px;text-align:center;margin-top:20px"><strong>Korancenter</strong></p>
        </div>
      </div>
    `,
  });
}

const SPAM_NOTICE = `
      <div style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:10px;padding:14px 16px;margin:18px 0">
        <p style="margin:0 0 4px;color:#92400E;font-weight:600;font-size:14px">Håll utkik i skräpposten</p>
        <p style="margin:0;color:#B45309;font-size:13px;line-height:1.5">
          Våra mejl hamnar ibland i skräppost eller spam. Hittade du det här mejlet där, markera det som
          "inte skräppost" och lägg till oss som kontakt – då hamnar kommande mejl om betalning, inloggning
          och kursstart i din inkorg.
        </p>
      </div>`;

export async function sendApprovalEmail({
  toEmail,
  applicantName,
  courseName,
  checkoutUrl,
  passwordSetupLink,
}: {
  toEmail: string;
  applicantName: string;
  courseName: string;
  checkoutUrl: string | null;
  passwordSetupLink: string | null;
}) {
  const resend = getResend();
  if (!resend) throw new Error("RESEND_API_KEY saknas");

  const stepCount = (checkoutUrl ? 1 : 0) + (passwordSetupLink ? 1 : 0);
  let stepIdx = 0;

  const checkoutBlock = checkoutUrl
    ? `
      <div style="background:#F9F5FF;border:1px solid #E9D5FF;border-radius:10px;padding:20px;margin:14px 0">
        <p style="margin:0 0 6px;color:#7B3FB0;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px">${stepCount > 1 ? `Steg ${++stepIdx}` : "Aktivera kursplats"}</p>
        <p style="margin:0 0 14px;color:#1A1520;font-weight:600">Betala och aktivera prenumerationen</p>
        <a href="${checkoutUrl}"
           style="display:inline-block;background:#7B3FB0;color:white;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:600">
          Betala via Stripe
        </a>
        <p style="margin:12px 0 0;color:#7B3FB0;font-size:12px">Faktureras månadsvis – avbokas när som helst.</p>
      </div>`
    : "";

  const passwordBlock = passwordSetupLink
    ? `
      <div style="background:#FAFAFA;border:1px solid #EEE;border-radius:10px;padding:20px;margin:14px 0">
        <p style="margin:0 0 6px;color:#666;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px">${stepCount > 1 ? `Steg ${++stepIdx}` : "Skapa konto"}</p>
        <p style="margin:0 0 14px;color:#1A1520;font-weight:600">Sätt ditt lösenord och logga in i elevportalen</p>
        <a href="${passwordSetupLink}"
           style="display:inline-block;background:white;color:#7B3FB0;border:2px solid #7B3FB0;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:600">
          Skapa lösenord
        </a>
        <p style="margin:12px 0 0;color:#999;font-size:12px">Länken är giltig i 24 timmar.</p>
      </div>`
    : "";

  const intro = stepCount > 1
    ? "Slutför följande steg för att komma igång – du kan göra dem i vilken ordning du vill:"
    : checkoutUrl
    ? "Slutför din betalning så aktiveras din kursplats:"
    : passwordSetupLink
    ? "Sätt ditt lösenord så du kommer åt din elevportal:"
    : "Vi kontaktar dig snart med nästa steg.";

  const { error } = await resend.emails.send({
    from: FROM,
    to: toEmail,
    subject: `Din ansökan till ${courseName} är godkänd!`,
    html: `
      <div style="font-family:sans-serif;max-width:540px;margin:0 auto">
        <div style="background:linear-gradient(135deg,#5C2D8A,#7B3FB0);padding:32px;border-radius:12px 12px 0 0;text-align:center">
          <h1 style="color:white;margin:0;font-size:22px">Korancenter</h1>
          <p style="color:rgba(255,255,255,0.85);margin:6px 0 0">Din ansökan är godkänd</p>
        </div>
        <div style="padding:28px;background:#fff;border:1px solid #eee;border-radius:0 0 12px 12px">
          <h2 style="color:#1A1520;margin-top:0">Assalamu alaikum, ${applicantName}!</h2>
          <p style="color:#555;line-height:1.6">
            Din ansökan till <strong>${courseName}</strong> är godkänd. ${intro}
          </p>
          ${checkoutBlock}
          ${passwordBlock}
          ${SPAM_NOTICE}
          <p style="color:#999;font-size:12px;text-align:center;margin-top:24px">
            Frågor? Kontakta oss på <a href="mailto:info@korancenter.se" style="color:#7B3FB0">info@korancenter.se</a><br/>
            <strong>Korancenter</strong>
          </p>
        </div>
      </div>
    `,
  });
  if (error) throw new Error(`Kunde inte skicka godkännandemejl: ${error.message}`);
}

export async function sendApplicationStatusEmail({
  toEmail,
  applicantName,
  courseName,
  status,
  redirectCourseName,
  notes,
}: {
  toEmail: string;
  applicantName: string;
  courseName: string;
  status: "approved" | "rejected" | "redirected";
  redirectCourseName?: string;
  notes?: string;
}) {
  const resend = getResend();
  if (!resend) throw new Error("RESEND_API_KEY saknas");

  const subjects: Record<string, string> = {
    approved: `Grattis! Din ansökan till ${courseName} har godkänts`,
    rejected: `Svar på din ansökan till ${courseName}`,
    redirected: `Vi rekommenderar en annan kurs för dig`,
  };

  const messages: Record<string, string> = {
    approved: `Vi är glada att meddela att din ansökan till <strong>${courseName}</strong> har <strong>godkänts</strong>! Vi kontaktar dig snart med betalningsinformation (månadsvis i förväg) och uppstartsdetaljer.`,
    rejected: `Tyvärr kan vi inte ta emot din ansökan till <strong>${courseName}</strong> just nu.`,
    redirected: `Efter att ha granskat din ansökan till <strong>${courseName}</strong> har vi flyttat den vidare till <strong>${redirectCourseName ?? "en annan kurs"}</strong> som passar din nuvarande nivå bättre. Du behöver inte ansöka igen. Den nya kursens lärare granskar nu ansökan och du får ett separat besked med betalningslänk när den godkänns.`,
  };

  const { error } = await resend.emails.send({
    from: FROM,
    to: toEmail,
    subject: subjects[status],
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto">
        <h2 style="color:#7B3FB0">Svar på din ansökan</h2>
        <p>Hej ${applicantName},</p>
        <p>${messages[status]}</p>
        ${notes ? `<p style="background:#f9f9f9;padding:12px;border-radius:8px;color:#555"><em>"${notes}"</em></p>` : ""}
        ${status === "rejected" ? "" : SPAM_NOTICE}
        <p style="margin-top:24px">Med vänliga hälsningar,<br/><strong>Korancenter</strong></p>
      </div>
    `,
  });
  if (error) throw new Error(`Kunde inte skicka statusmejl: ${error.message}`);
}
