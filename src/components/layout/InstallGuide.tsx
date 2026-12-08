import { useSyncExternalStore } from "react";
import { useI18n } from "@/i18n";
import { canPrompt, insideOtherApp, phone, promptInstall, subscribe } from "@/lib/install";

function ShareIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className="ml-1.5 inline-block align-[-3px]"
    >
      <path d="M8 10H6v11h12V10h-2M12 15V3M8.5 6.5 12 3l3.5 3.5" />
    </svg>
  );
}

/** Ligger i mobilmenyen, som bare tegnes i nettleseren når den åpnes. */
export default function InstallGuide() {
  const { t } = useI18n();
  const prompt = useSyncExternalStore(subscribe, canPrompt, () => false);
  const device = phone();
  if (!device) return null;

  const wrapped = insideOtherApp();
  const steps = wrapped ? [t.install.openInBrowser, ...t.install[device]] : t.install[device];

  return (
    <details
      className="group mt-auto pt-5 pb-[calc(1rem+env(safe-area-inset-bottom))]"
      onToggle={(event) => {
        if (event.currentTarget.open) {
          event.currentTarget.scrollIntoView({ block: "nearest" });
        }
      }}
    >
      <summary className="flex list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
        <img
          src="/ikon/icon-192.png"
          alt=""
          width={44}
          height={44}
          className="rounded-xl border border-line"
        />
        <span className="flex-1">
          <span className="block font-semibold">{t.install.title}</span>
          <span className="block text-sm text-mist">{t.install.summary}</span>
        </span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="shrink-0 group-open:rotate-180"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>

      {prompt && !wrapped ? (
        <button
          type="button"
          onClick={promptInstall}
          className="mt-5 min-h-12 w-full rounded-full border border-rose font-semibold text-rose"
        >
          {t.install.button}
        </button>
      ) : (
        <ol className="mt-5 list-decimal space-y-2 pl-5 leading-relaxed marker:text-rose">
          {steps.map((step) => (
            <li key={step} className="pl-1">
              {step}
              {device === "ios" && step === t.install.ios[0] ? <ShareIcon /> : null}
            </li>
          ))}
        </ol>
      )}
    </details>
  );
}
