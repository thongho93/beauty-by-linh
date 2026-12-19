import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import InstallGuide from "@/components/layout/InstallGuide";
import LanguageSwitch from "@/components/layout/LanguageSwitch";
import SnowToggle from "@/components/layout/SnowToggle";
import { navItems } from "@/components/layout/navItems";
import CloseButton from "@/components/ui/CloseButton";
import Modal from "@/components/ui/Modal";
import { business } from "@/data/siteContent";
import { useI18n } from "@/i18n";

const contactLinkClass =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-ivory/40 px-5 font-semibold hover:border-rose hover:text-rose";

function Logo() {
  const { t, path } = useI18n();

  return (
    <Link to={path("home")} aria-label={t.nav.logo} className="shrink-0 py-1">
      <img
        src="/img/logo-transparent.png"
        alt=""
        width={68}
        height={50}
        className="h-[50px] w-auto"
      />
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { t, path } = useI18n();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-night/90 backdrop-blur-md short:static">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between px-5 lg:px-12">
        <Logo />

        <nav
          aria-label={t.nav.mainMenu}
          className="hidden items-center gap-5 whitespace-nowrap min-[59.375rem]:flex lg:gap-8"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.page}
              to={path(item.page)}
              className={({ isActive }) =>
                `py-3 hover:text-rose ${isActive ? "text-rose underline underline-offset-8" : ""}`
              }
            >
              {t.nav[item.label]}
            </NavLink>
          ))}
          <div className="flex items-center gap-1">
            <SnowToggle />
            <LanguageSwitch />
          </div>
          <BookingLink className="btn-primary min-h-11 px-5 lg:px-6">{t.common.book}</BookingLink>
        </nav>

        <div className="ml-auto flex items-center gap-1 min-[59.375rem]:hidden">
          <SnowToggle />
          <LanguageSwitch />
          <button
            type="button"
            aria-label={t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="grid h-11 w-[min(2.75rem,14vw)] place-items-center"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M3 8h18M3 16h18" />
            </svg>
          </button>
        </div>
      </div>

      <Modal
        open={open}
        onClose={close}
        label={t.nav.menu}
        className="h-dvh w-screen bg-night text-ivory"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <Logo />
          <CloseButton onClick={close} label={t.nav.closeMenu} />
        </div>
        <nav aria-label={t.nav.menu} className="flex flex-1 flex-col px-5 pt-6">
          {[{ label: "home", page: "home" } as const, ...navItems].map((item) => (
            <Link
              key={item.page}
              to={path(item.page)}
              onClick={close}
              className="border-b border-line py-4 font-display text-3xl"
            >
              {t.nav[item.label]}
            </Link>
          ))}
          <BookingLink onClick={close} className="btn-primary mt-8">
            {t.common.book}
          </BookingLink>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a href={`tel:${business.phoneHref}`} className={contactLinkClass}>
              {t.contact.call(business.phone)}
            </a>
            <a href={`sms:${business.phoneHref}`} className={contactLinkClass}>
              {t.contact.sms}
            </a>
          </div>
          <InstallGuide />
        </nav>
      </Modal>
    </header>
  );
}
