import Image from "next/image";
import Link from "next/link";
import { CTA, FOOTER, IMAGES, LINKS, SITE } from "@/lib/content";
import Button from "@/components/Button";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/Icons";

const SOCIALS = [
  { label: "Instagram", href: LINKS.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: LINKS.facebook, Icon: FacebookIcon },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: LinkedInIcon },
];

export default function Footer() {
  return (
    /* Solid navy #0E2B49 (bg-brand-blue-ink). The green glow overlay that made the
       background look like a gradient has been removed. */
    <footer className="relative overflow-hidden bg-brand-blue-ink text-white">
      {/* CHANGED: added md:grid-rows-[auto_1fr] md:gap-y-0
          Row 1 is sized by the logo column + nav; the Connect column spans both rows,
          so its extra height doesn't stretch row 1 (needed for the button/Contact alignment). */}
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:grid-rows-[auto_1fr] md:gap-y-0">
        {/* CHANGED: flex column + md:row-start-1 + md:mb-0.5
            md:mb-0.5 lines the bottom of the CTA button up with the bottom of "Contact" */}
        <div className="flex flex-col md:row-start-1 md:mb-0.5">
          {/* CHANGED: p-3 → px-3 pb-3 pt-0, plus md:mt-[2px] and self-start
              Puts the top of the logo on the same line as the Explore / Connect headings.
              Re-check this when the white logo (no white box) goes in. */}
          <span className="inline-block self-start rounded-2xl bg-white px-3 pb-3 pt-0 md:mt-[2px]">
            <Image src={IMAGES.logo} alt={`${SITE.name}. ${SITE.tagline}`} width={1600} height={480} className="h-10 w-auto" />
          </span>
          <p className="mt-6 text-sm text-white/80">{SITE.copyright}</p>
          <p className="mt-1 text-sm font-medium">{SITE.ownerLegal}</p>
          <p className="text-sm text-white/80">{SITE.credential}</p>
          {/* CHANGED: md:mt-auto md:pt-5 pins the button to the bottom of the column */}
          <div className="mt-6 md:mt-auto md:pt-5">
            {/* CHANGED: green button kept; text now stays on ONE line on desktop with a smaller font */}
            <Button href="/contact" variant="green" className="lg:whitespace-nowrap lg:px-4 lg:text-xs xl:px-5 xl:text-[13px]">{CTA.bookShort}</Button>
          </div>
        </div>

        {/* CHANGED: added className (keeps the Explore column in row 1, top-aligned) */}
        <nav aria-label="Footer" className="md:row-start-1 md:self-start">
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-3">
            {FOOTER.links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/85 transition hover:text-white hover:underline hover:decoration-brand-copper hover:underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CHANGED: added className (Connect spans both rows) */}
        <div className="md:row-span-2 md:row-start-1">
          <p className="eyebrow">Connect</p>
          <a href={`mailto:${SITE.email}`} className="mt-4 block text-sm text-white/85 hover:text-white hover:underline hover:decoration-brand-copper hover:underline-offset-4">
            {SITE.email}
          </a>
          <ul className="mt-5 flex gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-brand-copper"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm italic text-white/70">{SITE.philosophy}</p>
        </div>
      </div>
    </footer>
  );
}