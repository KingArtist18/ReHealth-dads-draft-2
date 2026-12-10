import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import BridgeExplorer from "@/components/rebuild/BridgeExplorer";
import Journey from "@/components/rebuild/Journey";
import { CTA, REBUILD } from "@/lib/content";

/** Icons for the three "Together we will explore" items (same order as REBUILD.strategyCall.explore). */
const ICON_PROPS = {
  viewBox: "0 0 24 24",
  className: "h-6 w-6",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Target: which areas need the most attention */
function TargetIcon() {
  return (
    <svg {...ICON_PROPS}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}

/** Arrows in a loop: what you would like to change */
function ChangeIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M20 11a8 8 0 0 0-14.3-4.5L4 8.5" />
      <path d="M4 4v4.5h4.5" />
      <path d="M4 13a8 8 0 0 0 14.3 4.5l1.7-2" />
      <path d="M20 20v-4.5h-4.5" />
    </svg>
  );
}

/** Mountain: what has made lasting progress difficult */
function ObstacleIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M3 19l6-11 4 7 2.5-4L21 19H3Z" />
      <path d="M7.5 13.5l1.5-1.5 1.5 1.5" />
    </svg>
  );
}

const EXPLORE_ICONS = [TargetIcon, ChangeIcon, ObstacleIcon];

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
        <Reveal>
          <h2 className="type-h2 mt-3 text-brand-blue">{r.strategyCall.title}</h2>
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: copy. All paragraphs share one style; the closing line and button follow the page-wide pattern. */}
          <Reveal>
            <div className="space-y-4 text-lg text-brand-charcoal/85">
              <p>{r.strategyCall.intro}</p>
              {r.strategyCall.paras.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <p className="mt-6 text-xl font-semibold text-brand-blue">{r.strategyCall.strong}</p>
            <div className="mt-8">
              <Button href="/contact" variant="green" className="w-full sm:w-auto">{CTA.book}</Button>
            </div>
          </Reveal>

          {/* Right: the three cards stretch to the height of the copy so both columns end together */}
          <div className="flex flex-col">
            <Reveal>
              <p className="text-lg font-semibold text-brand-charcoal">{r.strategyCall.exploreLead}</p>
            </Reveal>
            <ul className="mt-4 flex flex-1 flex-col gap-4">
              {r.strategyCall.explore.map((item, i) => {
                const Icon = EXPLORE_ICONS[i] ?? TargetIcon;
                return (
                  <li key={item} className="flex-1">
                    <Reveal
                      delay={i * 0.1}
                      className="flex h-full items-center gap-5 rounded-xl border border-brand-mist bg-brand-paper p-6 shadow-sm transition duration-200 hover:border-brand-blue/30"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue">
                        <Icon />
                      </span>
                      <p className="font-medium">{item}</p>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>

      {/* Bridge */}
      <Section tone="paper">
        <Reveal className="measure">
          <h2 className="type-h2 mt-3 text-brand-blue">{r.bridge.title}</h2>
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
        <Reveal className="measure">
          <h2 className="type-h2 mt-3 text-brand-blue">{r.rightForYou.title}</h2>
          <p className="mt-6 text-lg text-brand-charcoal/85">{r.rightForYou.intro}</p>
          <p className="mt-6 text-lg font-semibold text-brand-charcoal">{r.rightForYou.lead}</p>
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
          <p className="text-lg text-brand-charcoal">{r.rightForYou.closing}</p>
          <p className="mt-3 text-lg font-semibold text-brand-charcoal">{r.rightForYou.strong}</p>
        </Reveal>
      </Section>

      {/* What makes it different */}
      <Section tone="paper">
        <Reveal className="measure">
          <h2 className="type-h2 mt-3 text-brand-blue">{r.different.title}</h2>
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
        <Reveal className="measure">
          <h2 className="type-h2 mt-3 text-brand-blue">{r.together.title}</h2>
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
        <Reveal className="measure">
          <h2 className="type-h2 mt-3">{r.journey.title}</h2>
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