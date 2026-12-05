"use client";

import { usePathname } from "next/navigation";
import { CursorFollower } from "./CursorFollower";
import { Noise } from "./Noise";
import { Preloader } from "./Preloader";
import { UndergroundFooter } from "./UndergroundFooter";
import { InteractiveLamp } from "./InteractiveLamp";
import { NavBar } from "./NavBar";

// The one-page home has its own simple look. Every other page (/work, /about,
// /resume, project pages) keeps the original chrome exactly as before.
export function SiteChrome({ children }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return <div className="relative z-10 bg-[#0a0a0a]">{children}</div>;
  }

  return (
    <>
      <Preloader />
      <Noise />
      <CursorFollower />
      <InteractiveLamp />
      <NavBar />
      <div className="relative z-10 bg-black">{children}</div>
      <UndergroundFooter />
    </>
  );
}
