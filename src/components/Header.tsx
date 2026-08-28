import { useEffect, useState } from "react";
import { scrollToSection, useNavigate } from "../hooks/useHashRoute";
import { DropletSolidIcon, MenuIcon, PlusIcon, XIcon } from "./icons";

interface HeaderProps {
  route: string;
  hasSubscriptions: boolean;
  onAdd: () => void;
}

export default function Header({ route, hasSubscriptions, onAdd }: HeaderProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [route]);

  const goHowItWorks = () => {
    setMenuOpen(false);
    if (route !== "/") {
      navigate("/");
      window.setTimeout(() => scrollToSection("how-it-works"), 90);
    } else {
      scrollToSection("how-it-works");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-pine-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#/"
          className="group flex items-center gap-2.5"
          aria-label="Subscription Leak — home"
        >
          <span className="text-mint-400 transition-transform duration-300 group-hover:-translate-y-0.5">
            <DropletSolidIcon size={24} />
          </span>
          <span className="font-display text-[17px] font-bold tracking-tight text-mist-50">
            Subscription&nbsp;Leak
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          <button
            type="button"
            onClick={goHowItWorks}
            className="rounded-full px-4 py-2 text-sm font-medium text-mist-300 transition-colors hover:bg-white/5 hover:text-mist-50"
          >
            How it works
          </button>
          <a
            href="#/about"
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-white/5 hover:text-mist-50 ${
              route === "/about" ? "text-mint-300" : "text-mist-300"
            }`}
          >
            About
          </a>
          <button
            type="button"
            onClick={onAdd}
            className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-full bg-mint-400 px-4 text-sm font-semibold text-pine-950 shadow-glow-mint transition-all hover:bg-mint-300 active:scale-[0.97]"
          >
            <PlusIcon size={15} strokeWidth={2.4} />
            {hasSubscriptions ? "Add" : "Add subscription"}
          </button>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-mist-200 transition-colors hover:bg-white/5 md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="modal-backdrop border-t border-white/[0.06] bg-pine-950/95 px-4 pb-5 pt-3 backdrop-blur-md md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={goHowItWorks}
              className="rounded-lg px-3 py-3 text-left text-[15px] font-medium text-mist-200 transition-colors hover:bg-white/5"
            >
              How it works
            </button>
            <a
              href="#/about"
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-mist-200 transition-colors hover:bg-white/5"
            >
              About
            </a>
            <a
              href="#/privacy"
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-mist-200 transition-colors hover:bg-white/5"
            >
              Privacy
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onAdd();
              }}
              className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-mint-400 px-4 text-[15px] font-semibold text-pine-950 transition-transform active:scale-[0.98]"
            >
              <PlusIcon size={16} strokeWidth={2.4} />
              {hasSubscriptions ? "Add another subscription" : "Add your first subscription"}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
