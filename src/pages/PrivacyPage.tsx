import Reveal from "../components/Reveal";
import { STORAGE_KEY } from "../lib/storage";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint-400">Privacy</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-5xl">
          Privacy, plainly.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-mist-400">
          The short version: your subscriptions are yours alone. Here's the
          slightly longer version.
        </p>
      </Reveal>

      <Reveal>
        <section className="mt-12 space-y-10">
          <section aria-labelledby="privacy-local">
            <h2 id="privacy-local" className="font-display text-2xl font-bold tracking-tight text-mist-50">
              Everything stays in your browser
            </h2>
            <p className="mt-4 leading-relaxed text-mist-400">
              When you add a subscription, it's saved to your browser's local
              storage under the key{" "}
              <code className="rounded bg-pine-800 px-1.5 py-0.5 font-mono text-[13px] text-mint-300">
                {STORAGE_KEY}
              </code>
              . That's it. There is no server, no database, and no account —
              so there is nothing for us to access, lose, or hand over. Clear
              your browser's site data (or use the{" "}
              <strong className="font-medium text-mist-200">Clear all data</strong>{" "}
              button) and it's gone.
            </p>
          </section>

          <section aria-labelledby="privacy-collect">
            <h2 id="privacy-collect" className="font-display text-2xl font-bold tracking-tight text-mist-50">
              What we don't collect
            </h2>
            <p className="mt-4 leading-relaxed text-mist-400">
              Subscription names, prices, categories, and totals never leave
              your device. The share feature is opt-in and shares only the
              totals <em>you</em> choose to send through your own device's
              share sheet or clipboard.
            </p>
          </section>

          <section aria-labelledby="privacy-analytics">
            <h2 id="privacy-analytics" className="font-display text-2xl font-bold tracking-tight text-mist-50">
              Analytics
            </h2>
            <p className="mt-4 leading-relaxed text-mist-400">
              The app includes a small analytics layer that measures product
              behavior only — events like "a subscription was added" — without
              any names, prices, financial details, or personal data. If a
              third-party analytics provider is ever added, this page will say
              so clearly.
            </p>
          </section>

          <section aria-labelledby="privacy-ads">
            <h2 id="privacy-ads" className="font-display text-2xl font-bold tracking-tight text-mist-50">
              Advertising
            </h2>
            <p className="mt-4 leading-relaxed text-mist-400">
              Reserved ad slots are clearly labeled and never cover the
              calculator, interrupt you, or appear before your results — no
              popups, no interstitials, no deceptive buttons. If advertising
              such as Google AdSense is enabled in those slots later, this
              policy will be updated to describe exactly what that means.
            </p>
          </section>

          <section aria-labelledby="privacy-changes">
            <h2 id="privacy-changes" className="font-display text-2xl font-bold tracking-tight text-mist-50">
              Changes
            </h2>
            <p className="mt-4 leading-relaxed text-mist-400">
              If this page ever changes, the update will be posted here with a
              new effective date. Effective: January 2026.
            </p>
          </section>
        </section>
      </Reveal>

      <Reveal>
        <div className="mt-14 border-t border-white/[0.07] pt-8">
          <a
            href="#/"
            className="inline-flex h-12 items-center rounded-full bg-mint-400 px-6 text-[15px] font-semibold text-pine-950 shadow-glow-mint transition-all hover:-translate-y-0.5 hover:bg-mint-300"
          >
            Back to the calculator
          </a>
        </div>
      </Reveal>
    </div>
  );
}
