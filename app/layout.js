import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Motion, ScrollProgress } from "../components/ui/motion";
import { Header } from "../components/shell/Header";
import { Footer } from "../components/shell/Footer";
import { site } from "../lib/site";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s | ${site.name}` },
  description: "Portfolio of Adarsh Chauhan: full-stack and AI projects, open-source work, resume and contact.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-ink text-paper antialiased">
        <Motion>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
        </Motion>
      </body>
    </html>
  );
}
