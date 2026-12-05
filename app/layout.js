import { Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Motion, ScrollProgress } from "../components/ui/motion";
import { Dock } from "../components/shell/Dock";
import { Footer } from "../components/shell/Footer";
import { site } from "../lib/site";

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s | ${site.name}` },
  description: "Portfolio of Adarsh Chauhan: full-stack and AI projects, open-source work, resume and contact.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistMono.variable} ${instrument.variable}`}>
      <body className="min-h-screen bg-black text-zinc-300 antialiased">
        <Motion>
          <ScrollProgress />
          {/* The centred column: a clear dashed boundary, plain black outside it. */}
          <div className="mx-auto min-h-screen w-full max-w-[760px] border-x border-dashed border-white/15 bg-[#080808]">
            <main className="overflow-x-clip">{children}</main>
            <Footer />
          </div>
          <Dock />
        </Motion>
      </body>
    </html>
  );
}
