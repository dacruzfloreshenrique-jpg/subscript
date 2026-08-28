import Reveal from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Add your subscriptions",
    body: "Name, price, billing cycle, category. Ten seconds each — no account, no bank login.",
  },
  {
    n: "02",
    title: "See the real yearly total",
    body: "Monthly charges get multiplied out, yearly ones broken down. The full picture appears instantly.",
  },
  {
    n: "03",
    title: "Simulate cuts & share",
    body: "Toggle what you'd consider cancelling, watch potential savings update live, then share your snapshot.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-white/[0.06] bg-pine-900/60"
      aria-labelledby="how-it-works-title"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint-400">
            How it works
          </p>
          <h2
            id="how-it-works-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-mist-50 sm:text-3xl"
          >
            Three steps to find your leak
          </h2>
        </Reveal>

        <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0">
          {STEPS.map((step, i) => (
            <li
              key={step.n}
              className={`h-full ${
                i > 0 ? "md:border-l md:border-dashed md:border-white/12 md:pl-8" : ""
              }`}
            >
              <Reveal delay={i * 110} className="h-full">
                <span className="font-mono text-sm font-semibold text-mint-400">{step.n}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-mist-50">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-mist-400">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
