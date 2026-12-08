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
    <main>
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
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="text-lg">{r.strategyCall.intro}</p>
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
              <p className="font-semibold text-brand-green group-hover:text-white">{rfyFullWidthItem}</p>
            </div>
          </Reveal>
        )}
      </Section>
    </main>
  );
}