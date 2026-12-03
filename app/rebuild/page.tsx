import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import BridgeExplorer from "@/components/rebuild/BridgeExplorer";
import Journey from "@/components/rebuild/Journey";
import { CTA, REBUILD } from "@/lib/content";

export const metadata: Metadata = {
  title: "The ReHealth ReBuild",
  description: REBUILD.heroTagline,
};

export default function RebuildPage() {
  const r = REBUILD;

  const rfyGridItems = r.rightForYou.items.slice(0, 6);
  const rfyFullWidthItem = r.rightForYou.items[6];

  return (
    <>
      <PageHero title={r.title} subtitle={r.heroTagline}>
        <div className="max-w-2xl space-y-4 text-white/85">
          {r.heroBody.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <p className="font-semibold text-white">{r.heroStrong}</p>
        </div>
        <div className="mt-8">
          <Button href="/contact" variant="green">{CTA.book}</Button>
        </div>
      </PageHero>

      {/* Win Streak Strategy Call */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h2 className="mt-3 text-3xl font-semibold text-brand-blue sm:text-4xl">{r.strategyCall.title}</h2>
            <p className="mt-5 text-lg">{r.strategyCall.intro}</p>
            {r.strategyCall.paras.map((t) => (
              <p key={t} className="mt-4 text-brand-charcoal/80">{t}</p>
            ))}
            <p className="mt-5 text-lg font-semibold text-brand-blue">{r.strategyCall.strong}</p>
            <div className="mt-7">
              <Button href="/contact" variant="blue">{CTA.book}</Button>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="font-semibold text-brand-charcoal">{r.strategyCall.exploreLead}</p>
            </Reveal>
            <ul className="mt-4 space-y-4">
              {r.strategyCall.explore.map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 0.1} className="flex items-start gap-4 rounded-xl border border-brand-mist bg-brand-paper p-6 shadow-soft">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-blue text-sm font-bold text-white">{i + 1}</span>
                    <p className="pt-1.5 font-medium">{item}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Bridge */}
      <Section tone="paper">
        <Reveal className="max-w-3xl">
          <h2 className="mt-3 text-3xl font-semibold text-brand-blue sm:text-5xl">{r.bridge.title}</h2>
          <div className="mt-6 space-y-4 text-lg text-brand-charcoal/85">
            {r.bridge.paras.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12" delay={0.1}>
          <BridgeExplorer />
        </Reveal>
        <Reveal className="mt-10 max-w-3xl">
          <p className="text-xl font-semibold text-brand-blue">{r.bridge.strong}</p>
        </Reveal>
      </Section>

      {/* Right for you */}
      <Section tone="white">
        <Reveal className="max-w-3xl">
          <h2 className="mt-3 text-3xl font-semibold text-brand-blue sm:text-5xl">{r.rightForYou.title}</h2>
          <p className="mt-6 text-lg text-brand-charcoal/85">{r.rightForYou.intro}</p>
          <p className="mt-6 font-semibold">{r.rightForYou.lead}</p>
        </Reveal>

        {/* First six cards: 2 columns × 3 rows. No checkmarks. Green hover. 12px radius, 24px padding, 200ms hover, #F3F5F6 bg */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {rfyGridItems.map((item, i) => (
            <li key={item}>
              <Reveal
                delay={(i % 2) * 0.1}
                className="group h-full rounded-xl bg-brand-card p-6 transition duration-200 hover:bg-brand-green hover:text-white"
              >
                <p className="text-brand-charcoal/80 group-hover:text-white">{item}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Seventh card: full width, centered, Poppins SemiBold, ReHealth green text. */}
        {rfyFullWidthItem && (
          <Reveal className="mt-6">
            <div className="group h-full rounded-xl bg-brand-card p-6 text-center transition duration-200 hover:bg-brand-green">
              <p className="font-semibold text-brand-green group-hover:text-white">
                {rfyFullWidthItem}
              </p>
            </div>
          </Reveal>
        )}

        {/* Closing copy: 32px above. Charcoal #222222. Regular / SemiBold. */}
        <Reveal className="mt-8 max-w-3xl">
          <p className="text-brand-charcoal">{r.rightForYou.closing}</p>
          <p className="mt-3 font-semibold text-brand-charcoal">{r.rightForYou.strong}</p>
        </Reveal>
      </Section>

      {/* What makes it different */}
      <Section tone="paper">
        <Reveal className="max-w-3xl">
          <h2 className="mt-3 text-3xl font-semibold text-brand-blue sm:text-5xl">{r.different.title}</h2>
          <p className="mt-6 text-xl font-semibold">{r.different.lead}</p>
          {r.different.paras.map((t) => (
            <p key={t} className="mt-4 text-lg text-brand-charcoal/85">{t}</p>
          ))}
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {r.different.points.map((pt, i) => (
            <li key={pt.title}>
              {/* Card specs: 12px radius, 24px padding, 200ms hover, white bg, 2-3px copper top border */}
              <Reveal delay={i * 0.1} className="h-full rounded-xl border-t-[3px] border-brand-copper bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-lift">
                <h3 className="text-lg font-semibold text-brand-blue">{pt.title}</h3>
                <p className="mt-3 text-brand-charcoal/80">{pt.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-10 max-w-3xl">
          <p className="text-xl font-semibold text-brand-charcoal">{r.different.strong}</p>
        </Reveal>
      </Section>

      {/* Working together */}
      <Section tone="white">
        <Reveal className="max-w-3xl">
          <h2 className="mt-3 text-3xl font-semibold text-brand-blue sm:text-5xl">{r.together.title}</h2>
          <p className="mt-6 text-lg text-brand-charcoal/85">{r.together.intro}</p>
        </Reveal>
        
        {/* Grid: md:grid-cols-6 allows 3 items on row 1 (col-span-2) and 2 centered on row 2 (col-span-3) */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-6">
          {r.together.points.map((pt, i) => {
            const isLastTwo = i >= 3;
            return (
              <li key={pt.title} className={isLastTwo ? "md:col-span-3" : "md:col-span-2"}>
                {/* Card specs: 12px radius, 24px padding, 200ms hover, #F3F5F6 bg. Numbers removed. */}
                <Reveal delay={(i % 3) * 0.1} className="group h-full rounded-xl bg-brand-card p-6 transition duration-200 hover:bg-brand-blue hover:text-white">
                  <h3 className="text-lg font-semibold text-brand-blue group-hover:text-white">{pt.title}</h3>
                  <p className="mt-3 text-brand-charcoal/80 group-hover:text-white/90">{pt.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
        
        <Reveal className="mt-10 max-w-3xl">
          <p className="text-xl font-semibold text-brand-charcoal">{r.together.strong}</p>
        </Reveal>
      </Section>

      {/* Journey */}
      <Section tone="ink">
        <Reveal className="max-w-3xl">
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">{r.journey.title}</h2>
          <p className="mt-6 text-lg text-white/85">{r.journey.intro}</p>
          <p className="mt-4 font-semibold">{r.journey.lead}</p>
        </Reveal>
        <Journey />
        <Reveal className="mt-12 max-w-3xl">
          <p className="text-xl font-semibold">{r.journey.strong}</p>
        </Reveal>
      </Section>

      {/* Final CTA */}
      <section className="rh-cta" aria-labelledby="rh-cta-title">
        <div className="rh-cta-inner">
          <h2 id="rh-cta-title">
            <span className="ln">Ready to Become the Man</span>{" "}
            <span className="ln">You Want to Be?</span>
          </h2>
          <p>
            You don’t need to have everything figured out before you start. If you’re ready to make meaningful changes but aren’t sure where to begin, let’s talk. Together, we can identify what matters most right now and find the next small step forward.
          </p>
          <a
            className="rh-cta-btn"
            href="https://calendar.app.google/Prtrgbvwg7ScD4Cz7"
            target="_blank"
            rel="noopener"
          >
            Book a Win Streak Strategy Call
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>
    </>
  );
}