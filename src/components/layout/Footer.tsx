import { useState, type FormEvent } from "react";
import { business, refillPolicy } from "@/data/siteContent";
import {
  isContactDatabaseConfigured,
  saveContactMessage,
  type ContactMessageInput,
} from "@/lib/contactDatabase";

const fieldClass =
  "w-full rounded-lg border border-ink-soft bg-powder-raised px-3 py-3 text-base text-ink";

function openMailClient({ name, email, message }: ContactMessageInput) {
  const subject = encodeURIComponent(`Henvendelse fra ${name}`);
  const body = encodeURIComponent(`Fra: ${name}\nE-post: ${email}\n\n${message}`);
  window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`;
}

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const payload = { name: read("name"), email: read("email"), message: read("message") };

    if (!payload.name || !payload.email || !payload.message) {
      setFeedback("Fyll ut navn, e-post og melding.");
      return;
    }

    const mailFallback = () => {
      openMailClient(payload);
      setFeedback("Meldingen er lagt inn i e-postprogrammet ditt. Trykk send der.");
    };

    if (!isContactDatabaseConfigured()) {
      mailFallback();
      return;
    }

    setIsSubmitting(true);
    try {
      await saveContactMessage(payload);
      form.reset();
      setFeedback("Takk! Meldingen er sendt.");
    } catch {
      mailFallback();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-4">
      <label className="flex flex-col gap-1">
        Navn
        <input name="name" type="text" autoComplete="name" required className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1">
        E-post
        <input name="email" type="email" autoComplete="email" required className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1">
        Melding
        <textarea name="message" rows={4} required className={fieldClass} />
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="min-h-12 self-start rounded-full bg-ink px-8 font-semibold text-ivory disabled:opacity-60"
      >
        {isSubmitting ? "Sender…" : "Send melding"}
      </button>
      <p aria-live="polite" className="text-ink-soft">
        {feedback}
      </p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] min-[950px]:pb-0">
      <section id="kontakt" className="scroll-mt-16 bg-powder text-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:px-12">
          <div>
            <h2 className="heading">Her finner du meg</h2>
            <address className="mt-4 text-lg not-italic leading-relaxed">
              {business.street}
              <br />
              {business.city}
            </address>
            <div className="mt-5 grid max-w-sm grid-cols-2 gap-2">
              {[
                { label: "Veibeskrivelse", href: business.mapUrl, external: true },
                { label: "Send SMS", href: `sms:${business.phoneHref}` },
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
                  Ring {business.phone}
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
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">{refillPolicy}</p>
          </div>

          <div>
            <details className="border-y border-powder-line py-2">
              <summary className="flex min-h-12 items-center text-lg font-semibold">
                Send en melding
              </summary>
              <ContactForm />
            </details>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm leading-relaxed text-mist sm:grid-cols-2 lg:px-12">
        <section id="vilkar" className="scroll-mt-20">
          <h2 className="text-base font-semibold text-ivory">Vilkår</h2>
          <p className="mt-1">
            Avbestilling må skje i god tid før timen. Ved for sen avbestilling kan gebyr forekomme.
          </p>
        </section>
        <section id="personvern" className="scroll-mt-20">
          <h2 className="text-base font-semibold text-ivory">Personvern</h2>
          <p className="mt-1">
            Kontaktinformasjon brukes kun for å følge opp henvendelser og deles ikke med
            tredjeparter.
          </p>
        </section>
        <p>
          © {new Date().getFullYear()} {business.name}
        </p>
      </div>
    </footer>
  );
}
