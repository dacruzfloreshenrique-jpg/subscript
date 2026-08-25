import Reveal from "../components/Reveal";
import { XIcon } from "../components/icons";

const FORMULAS = [
  { label: "Monthly plan → yearly", formula: "price × 12" },
  { label: "Yearly plan → monthly", formula: "price ÷ 12" },
  { label: "Daily cost", formula: "yearly total ÷ 365" },
  { label: "Potential savings", formula: "sum of yearly costs you'd cut" },
];

const NEVERS = [
  "No accounts, no email, no sign-up of any kind.",
  "No bank connections and no transaction scraping.",
  "No selling or sharing of your data — it never leaves the device.",
  "No guilt trips. Curiosity beats shame.",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint-400">About</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-5xl">
          A tiny tool with one job
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-mist-400">
          Subscription Leak exists to answer a single question:{" "}
          <em className="font-medium not-italic text-mist-100">
            what do all of my subscriptions actually cost per year?
          </em>{" "}
          Not what they feel like at checkout — what they quietly add up to.
        </p>
      </Reveal>

      <Reveal>
        <section className="mt-12" aria-labelledby="about-why">
          <h2 id="about-why" className="font-display text-2xl font-bold tracking-tight text-mist-50">
            Why it exists
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-mist-400">
            <p>
              Subscriptions are designed to be forgettable. Ten dollars here,
              fifteen there — each one too small to worry about, each one
              renewing automatically. Most people have never done the yearly
              math, and that's exactly the math that matters.
            </p>
            <p>
              This tool does that math instantly. You type a few subscriptions,
              and the monthly, yearly, and daily picture appears. Then you can
              simulate cuts and see what you'd keep — no spreadsheets, no
              account, no judgment.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-12" aria-labelledby="about-math">
          <h2 id="about-math" className="font-display text-2xl font-bold tracking-tight text-mist-50">
            How the math works
          </h2>
          <p className="mt-4 leading-relaxed text-mist-400">
            Everything runs in your browser with plain arithmetic — no models,
            no estimates, no fine print:
          </p>
          <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2">
            {FORMULAS.map((f) => (
              <div key={f.label} className="bg-pine-850 p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-500">
                  {f.label}
                </dt>
                <dd className="mt-2 font-mono text-[15px] font-medium text-mint-300">
                  {f.formula}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-12" aria-labelledby="about-never">
          <h2 id="about-never" className="font-display text-2xl font-bold tracking-tight text-mist-50">
            What this tool will never do
          </h2>
          <ul className="mt-5 space-y-3">
            {NEVERS.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed text-mist-400">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ember-500/12 text-ember-400">
                  <XIcon size={11} strokeWidth={2.4} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-8">
          <a
            href="#/"
            className="inline-flex h-12 items-center rounded-full bg-mint-400 px-6 text-[15px] font-semibold text-pine-950 shadow-glow-mint transition-all hover:-translate-y-0.5 hover:bg-mint-300"
          >
            Try the calculator
          </a>
          <a
            href="#/privacy"
            className="inline-flex h-12 items-center rounded-full px-4 text-[15px] font-medium text-mist-300 transition-colors hover:text-mist-50"
          >
            Privacy, plainly →
          </a>
        </div>
      </Reveal>
    </div>
  );
}
