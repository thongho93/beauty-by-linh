import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import SalonMap from "@/components/layout/SalonMap";
import { openingRows } from "@/data/openingHours";
import { business } from "@/data/siteContent";
import { useI18n } from "@/i18n";
import type { Dictionary } from "@/i18n/nb";
import {
  isContactDatabaseConfigured,
  saveContactMessage,
  type ContactMessageInput,
} from "@/lib/contactDatabase";
import { trackContactSent } from "@/lib/analytics";
import { sendToNetlify } from "@/lib/netlifyForms";

const fieldClass =
  "w-full rounded-xl border border-ink-soft/70 bg-white px-4 py-3 text-base text-ink";
const pillClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-ink px-5 font-semibold hover:bg-ink hover:text-ivory";

function openMailClient(
  { name, email, message }: ContactMessageInput,
  text: Dictionary["contact"],
) {
  const subject = encodeURIComponent(text.mailSubject(name));
  const body = encodeURIComponent(text.mailBody(name, email, message));
  window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`;
}

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Hva som skjedde, ikke selve teksten, så meldingen følger med når man bytter språk.
  const [feedback, setFeedback] = useState<"missing" | "sent" | "failed" | null>(null);
  const { t } = useI18n();
  const text = t.contact;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const payload = { name: read("name"), email: read("email"), message: read("message") };

    if (!payload.name || !payload.email || !payload.message) {
      setFeedback("missing");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);
    try {
      if (isContactDatabaseConfigured()) {
        await saveContactMessage(payload);
      } else {
        await sendToNetlify(payload, read("bot-field"));
      }
      form.reset();
      setFeedback("sent");
      trackContactSent();
    } catch {
      openMailClient(payload, text);
      setFeedback("failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-3 pb-2">
      {/* Felle for roboter: skjult for mennesker, så den skal stå tom. */}
      <div hidden>
        <input name="bot-field" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex flex-col gap-1.5">
        {text.name}
        <input name="name" type="text" autoComplete="name" required className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1.5">
        {text.email}
        <input name="email" type="email" autoComplete="email" required className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1.5">
        {text.message}
        <textarea name="message" rows={4} required className={fieldClass} />
      </label>
      <p className="text-sm text-ink-soft">{text.responseNote}</p>
      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-12 rounded-full bg-ink px-8 font-semibold text-ivory disabled:opacity-60 sm:self-start"
      >
        {isSubmitting ? text.sending : text.send}
      </button>
      <p aria-live="polite" className="text-ink-soft empty:hidden">
        {feedback === "failed" ? text.failed(business.phone) : feedback ? text[feedback] : ""}
      </p>
    </form>
  );
}

/**
 * To kolonner: skjemaet står alltid åpent. Mobil: det åpnes med ett trykk.
 * Valget gjøres med CSS, så det er riktig allerede i den forhåndsrendrede HTML-en.
 */
function MessagePanel({ heading: Title }: { heading: "h2" | "h3" }) {
  const [open, setOpen] = useState(false);
  const title = useI18n().t.contact.formTitle;

  return (
    <div className="rounded-2xl border border-powder-line bg-powder-raised px-5 py-2 md:p-7">
      <Title className="text-lg font-semibold">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="kontaktskjema"
          onClick={() => setOpen(!open)}
          className="flex min-h-12 w-full items-center justify-between gap-4 md:hidden"
        >
          {title}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            className={open ? "rotate-180" : ""}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <span className="hidden items-center md:flex">{title}</span>
      </Title>
      <div id="kontaktskjema" className={open ? "block" : "hidden md:block"}>
        <ContactForm />
      </div>
    </div>
  );
}

/**
 * Hvor salongen ligger øverst, med kartet ved siden av. Under: åpningstider og kontakt. Den korte
 * utgaven (nederst på de andre sidene) stopper etter kartet og lenker til kontaktsiden.
 */
export default function ContactSection({
  heading: Heading = "h2",
  className = "",
  compact = false,
}: {
  heading?: "h1" | "h2";
  className?: string;
  compact?: boolean;
}) {
  const { t, path } = useI18n();
  const text = t.contact;
  const Subheading = Heading === "h1" ? "h2" : "h3";
  const arrival = [...text.directions, ...text.parking];

  return (
    <section id="kontakt" className={`scroll-mt-16 bg-powder text-ink ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-14">
          <div className="flex flex-col items-start">
            <Heading className="heading">{text.heading}</Heading>
            <address className="mt-4 text-xl leading-snug not-italic">
              {business.street}
              <br />
              {business.city}
            </address>

            {/* Den korte utgaven står nederst på alle sider, så ring og SMS er alltid ett trykk unna. */}
            {compact ? (
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={`tel:${business.phoneHref}`} className={pillClass}>
                  {text.call(business.phone)}
                </a>
                <a href={`sms:${business.phoneHref}`} className={pillClass}>
                  {text.sms}
                </a>
              </div>
            ) : null}

            <p className="mt-7 mb-2 text-sm text-ink-soft">{text.walkNote}</p>
            {/* Faste kolonner, så alt står rett under hverandre med én ting på hver linje. */}
            <ul className="w-full divide-y divide-powder-line border-y border-powder-line">
              {arrival.map((row, index) => (
                <li key={row.stop} className="flex flex-wrap items-baseline gap-x-2 py-3">
                  {/* Samme navn som linjen over vises ikke igjen, men leses fortsatt opp. */}
                  <span className="w-[5.5rem] shrink-0">
                    <span
                      className={
                        arrival[index - 1]?.mode === row.mode ? "sr-only" : "font-semibold"
                      }
                    >
                      {row.mode}
                    </span>
                  </span>
                  {/* Med stor skrift går teksten og tiden ned under navnet. */}
                  <span className="flex min-w-0 grow basis-[11rem] flex-wrap items-baseline justify-between gap-x-2">
                    <span className="flex-1 text-ink-soft">{row.stop}</span>
                    <span className="ml-auto text-right tabular-nums">{row.walk}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={business.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 max-w-full items-center rounded-full bg-ink px-[min(2rem,8vw)] text-center font-semibold text-ivory"
              >
                {text.route}
              </a>
              {compact ? (
                <Link to={path("kontakt")} className="text-link">
                  {text.more}
                </Link>
              ) : null}
            </div>
          </div>

          <SalonMap />
        </div>

        {compact ? null : (
          <div className="mt-12 grid grid-cols-1 items-start gap-8 border-t border-powder-line pt-10 md:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-8">
              <div>
                <Subheading className="mb-3 text-lg font-semibold">{text.hoursTitle}</Subheading>
                <ul className="leading-relaxed">
                  {openingRows.map((row) => (
                    <li key={row.from} className="flex justify-between gap-4">
                      <span>{text.dayRange(text.days[row.from], text.days[row.to])}</span>
                      <span className="tabular-nums">{row.hours ?? text.closed}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-sm text-ink-soft">{text.openingHoursNote}</p>
              </div>

              <div>
                <Subheading className="mb-3 text-lg font-semibold">{text.contactTitle}</Subheading>
                <div className="flex flex-wrap gap-2">
                  <a href={`tel:${business.phoneHref}`} className={pillClass}>
                    {text.call(business.phone)}
                  </a>
                  <a href={`sms:${business.phoneHref}`} className={pillClass}>
                    {text.sms}
                  </a>
                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={pillClass}
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            <MessagePanel heading={Subheading} />
          </div>
        )}
      </div>
    </section>
  );
}
