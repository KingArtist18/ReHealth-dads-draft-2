import Link from "next/link";
import { CTA, HOME } from "@/lib/content";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

type Props = {
  headline?: string;
  text?: string;
  buttonLabel?: string;
  buttonHref?: string;
  /** Text of the small underlined link under the button. Pass null to leave it out. */
  guideLink?: string | null;
  guideHref?: string;
};

/**
 * Closing call-to-action band (Robert's approved homepage design).
 * With no props it renders the homepage version. Other pages reuse it with their own wording and link,
 * so every page's final CTA looks identical.
 */
export default function ClosingCTA({
  headline = HOME.closing.headline,
  text = HOME.closing.text,
  buttonLabel = CTA.bookShort,
  buttonHref = "/contact",
  guideLink = HOME.closing.guideLink,
  guideHref = "/free-guide",
}: Props) {
  const external = /^https?:\/\//.test(buttonHref);

  return (
    <section className="relative overflow-hidden bg-brand-blue py-24 text-center text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand-green/25 blur-3xl" />
      <div className="container-x relative">
        <Reveal>
          <h2 className="type-h2 mx-auto">{headline}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">{text}</p>
          <div className="mt-9">
            <Button href={buttonHref} variant="white">
              {buttonLabel}
              {external && <span className="sr-only"> (opens in a new tab)</span>}
            </Button>
          </div>
          {guideLink && (
            <Link href={guideHref} className="mt-6 inline-block text-sm font-semibold underline decoration-brand-copper decoration-2 underline-offset-4 hover:text-white/80">
              {guideLink}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}