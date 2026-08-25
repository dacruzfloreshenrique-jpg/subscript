import { DropletSolidIcon, LockIcon } from "./icons";
import { scrollToSection, useNavigate } from "../hooks/useHashRoute";

interface FooterProps {
  route: string;
}

export default function Footer({ route }: FooterProps) {
  const navigate = useNavigate();

  const goHowItWorks = () => {
    if (route !== "/") {
      navigate("/");
      window.setTimeout(() => scrollToSection("how-it-works"), 90);
    } else {
      scrollToSection("how-it-works");
    }
  };

  return (
    <footer className="border-t border-white/[0.06] bg-pine-900/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#/" className="flex items-center gap-2.5">
              <span className="text-mint-400">
                <DropletSolidIcon size={22} />
              </span>
              <span className="font-display text-base font-bold tracking-tight text-mist-50">
                Subscription Leak
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-mist-500">
              A free, private tool that shows what your recurring subscriptions
              really cost — and what you could keep by cutting a few.
            </p>
          </div>

          <nav className="flex gap-14" aria-label="Footer">
            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600">
                Product
              </p>
              <button
                type="button"
                onClick={goHowItWorks}
                className="w-fit text-sm text-mist-400 transition-colors hover:text-mist-100"
              >
                How it works
              </button>
              <a href="#/" className="text-sm text-mist-400 transition-colors hover:text-mist-100">
                Calculator
              </a>
            </div>
            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist-600">
                Legal
              </p>
              <a
                href="#/about"
                className="text-sm text-mist-400 transition-colors hover:text-mist-100"
              >
                About
              </a>
              <a
                href="#/privacy"
                className="text-sm text-mist-400 transition-colors hover:text-mist-100"
              >
                Privacy
              </a>
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-[13px] text-mist-600 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <LockIcon size={13} className="text-mint-600" />
            Your data stays in this browser. Nothing is uploaded, ever.
          </p>
          <p className="font-mono text-[11px] tracking-wide">
            © 2026 Subscription Leak · Built for curious subscribers
          </p>
        </div>
      </div>
    </footer>
  );
}
