import { useState, type FormEvent } from "react";
import BookingLink from "@/components/booking/BookingLink";
import SalonMap from "@/components/layout/SalonMap";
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
  "w-full rounded-lg border border-ink-soft bg-powder-raised px-3 py-3 text-base text-ink";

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
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-4">
      {/* Felle for roboter: skjult for mennesker, så den skal stå tom. */}
      <div hidden>
        <input name="bot-field" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex flex-col gap-1">
        {text.name}
        <input name="name" type="text" autoComplete="name" required className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1">
        {text.email}
        <input name="email" type="email" autoComplete="email" required className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1">
        {text.message}
        <textarea name="message" rows={4} required className={fieldClass} />
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-12 self-start rounded-full bg-ink px-8 font-semibold text-ivory disabled:opacity-60"
      >
        {isSubmitting ? text.sending : text.send}
      </button>
      <p aria-live="polite" className="text-ink-soft">
        {feedback === "failed" ? text.failed(business.phone) : feedback ? text[feedback] : ""}
      </p>
    </form>
  );
}

/**
 * To kolonner: skjemaet står alltid åpent. Mobil: det åpnes med ett trykk.
 * Valget gjøres med CSS, så det er riktig allerede i den forhåndsrendrede HTML-en.
 */
function MessagePanel() {
  const [open, setOpen] = useState(false);
  const title = useI18n().t.contact.formTitle;

  return (
    <div className="border-y border-powder-line py-2">
      <h2 className="text-lg font-semibold">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="kontaktskjema"
          onClick={() => setOpen(!open)}
          className="flex min-h-12 w-full items-center md:hidden"
        >
          {title}
        </button>
        <span className="hidden min-h-12 items-center md:flex">{title}</span>
      </h2>
      <div id="kontaktskjema" className={open ? "block" : "hidden md:block"}>
        <ContactForm />
      </div>
    </div>
  );
}

/** Adresse, reisevei, kontaktskjema og kart. Egen side på /kontakt, ellers nederst på hver side. */
export default function ContactSection({
  heading: Heading = "h2",
  className = "",
}: {
  heading?: "h1" | "h2";
  className?: string;
}) {
  const text = useI18n().t.contact;

  return (
    <section id="kontakt" className={`scroll-mt-16 bg-powder text-ink ${className}`}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:px-12">
        <div>
          <Heading className="heading">{text.heading}</Heading>
          <address className="mt-4 text-lg not-italic leading-relaxed">
            {business.street}
            <br />
            {business.city}
          </address>
          <ul className="mt-3 leading-relaxed">
            {text
              .openingHours(business.openingHours.opens, business.openingHours.closes)
              .map((line) => (
                <li key={line}>{line}</li>
              ))}
          </ul>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text.openingHoursNote}</p>
          <BookingLink className="text-link text-sm">{text.openingHoursLink}</BookingLink>
          <ul className="mt-3 leading-relaxed text-ink-soft">
            {text.directions.map((direction) => (
              <li key={direction}>{direction}</li>
            ))}
          </ul>
          <div className="mt-5 grid max-w-sm grid-cols-2 gap-2">
            {[
              { label: text.route, href: business.mapUrl, external: true },
              { label: text.sms, href: `sms:${business.phoneHref}` },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex min-h-12 items-center justify-center rounded-full border border-ink font-semibold"
              >
                {link.label}
              </a>
            ))}
          </div>
          <ul className="mt-4 flex flex-col">
            <li>
              <a href={`tel:${business.phoneHref}`} className="text-link">
                {text.call(business.phone)}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="text-link break-all">
                {business.email}
              </a>
            </li>
            <li>
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <MessagePanel />
        </div>

        <SalonMap />
      </div>
    </section>
  );
}
