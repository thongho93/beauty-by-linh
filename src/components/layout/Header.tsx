import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import CloseButton from "@/components/ui/CloseButton";
import Modal from "@/components/ui/Modal";

const navItems = [
  { label: "Behandlinger", to: "/tjenester" },
  { label: "Priser", to: "/priser" },
  { label: "Galleri", to: "/galleri" },
  { label: "Finn meg", to: "/#kontakt" },
];

function Logo() {
  return (
    <Link to="/" aria-label="Lashes by Linh, til forsiden" className="shrink-0 py-1">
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

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-night/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-12">
        <Logo />

        <nav aria-label="Hovedmeny" className="hidden items-center gap-8 min-[950px]:flex">
          {navItems.map((item) =>
            item.to.includes("#") ? (
              <Link key={item.to} to={item.to} className="py-3 hover:text-rose">
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `py-3 hover:text-rose ${isActive ? "text-rose" : ""}`}
              >
                {item.label}
              </NavLink>
            ),
          )}
          <BookingLink className="btn-primary min-h-11 px-6">Se ledige timer</BookingLink>
        </nav>

        <button
          type="button"
          aria-label="Åpne meny"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="grid h-11 w-11 place-items-center min-[950px]:hidden"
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

      <Modal
        open={open}
        onClose={close}
        label="Meny"
        className="h-dvh w-screen bg-night text-ivory"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <Logo />
          <CloseButton onClick={close} label="Lukk meny" />
        </div>
        <nav aria-label="Meny" className="flex flex-1 flex-col px-5 pt-6">
          {[{ label: "Hjem", to: "/" }, ...navItems].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={close}
              className="border-b border-line py-4 font-display text-3xl"
            >
              {item.label}
            </Link>
          ))}
          <BookingLink onClick={close} className="btn-primary mt-8">
            Se ledige timer
          </BookingLink>
        </nav>
      </Modal>
    </header>
  );
}
