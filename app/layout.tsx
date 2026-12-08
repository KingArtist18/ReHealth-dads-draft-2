import type { Metadata, Viewport } from "next";
import { Poppins, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

// Display face for headlines and the italic accent line (approved typography spec, Ticket #3).
// Instrument Serif ships in one weight (400), so headings must stay font-normal to avoid faux bold.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "ReHealth Dads | Become the Man You Want to Be", template: "%s | ReHealth Dads" },
  description:
    "Coaching and practical support for fathers who want to become the man they want to be, one small win at a time.",
};

export const viewport: Viewport = { themeColor: "#1F5A92" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${instrumentSerif.variable}`}>
      <body className="font-sans">
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}