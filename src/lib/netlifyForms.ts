import type { ContactMessageInput } from "@/lib/contactDatabase";

/**
 * Sender meldingen til Netlify Forms. Kaster en feil hvis den ikke ble tatt imot,
 * for eksempel når skjemaer ikke er slått på i Netlify (svaret er da 404).
 */
export async function sendToNetlify(message: ContactMessageInput, botField: string) {
  // Utviklingsserveren svarer 200 uten å sende noe, så det må ikke regnes som sendt.
  if (import.meta.env.DEV) throw new Error("Netlify Forms finnes ikke lokalt");

  const body = new URLSearchParams({
    "form-name": "kontakt",
    "bot-field": botField,
    ...message,
  });

  const response = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!response.ok) throw new Error(`Netlify Forms svarte ${response.status}`);
}
