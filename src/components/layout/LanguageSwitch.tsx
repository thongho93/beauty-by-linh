import { Link, useLocation } from "react-router-dom";
import { useHydrated } from "@/hooks/useHydrated";
import { useI18n } from "@/i18n";
import { langs, languages } from "@/i18n/languages";
import { routes } from "@/i18n/routes";

/** Lenker til samme side på de andre språkene. */
export default function LanguageSwitch() {
  const { lang, page, t } = useI18n();
  const { search, hash } = useLocation();
  // Den forhåndsrendrede siden kjenner ikke det som står etter «?» og «#».
  const rest = useHydrated() ? { search, hash } : {};

  return (
    <ul aria-label={t.nav.language} className="flex items-center">
      {langs.map((code) => (
        <li key={code} className="border-line not-first:border-l">
          <Link
            to={{ pathname: routes[page ?? "home"][code], ...rest }}
            hrefLang={code}
            lang={code}
            aria-label={languages[code].name}
            aria-current={code === lang ? "true" : undefined}
            className="grid h-11 w-[min(2.5rem,12.5vw)] place-items-center text-sm text-mist hover:text-rose aria-current:font-semibold aria-current:text-ivory"
          >
            {languages[code].short}
          </Link>
        </li>
      ))}
    </ul>
  );
}
