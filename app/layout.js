import { Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Motion } from "../components/ui/motion";
import { Dock } from "../components/shell/Dock";
import { Footer } from "../components/shell/Footer";
import { SideTexture } from "../components/shell/SideTexture";
import { site } from "../lib/site";

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

const description = "Portfolio of Adarsh Chauhan: full-stack and AI projects, open-source work, resume and contact.";
const title = `${site.name}, ${site.role.toLowerCase()}`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Adarsh Chauhan, software engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistMono.variable} ${instrument.variable}`}>
      <body className="min-h-screen bg-black text-zinc-300 antialiased">
        <SideTexture />
        <Motion>
          {/* The centred column: a clear dashed boundary, plain black outside it. */}
          <div className="relative z-[1] mx-auto min-h-screen w-full max-w-[760px] border-x border-white/[0.06] bg-[#080808]">
            <main className="overflow-x-clip">{children}</main>
            <Footer />
          </div>
          <Dock />
        </Motion>
      </body>
    </html>
  );
}
