import { Reveal } from "../ui/motion";

// "ABOUT ME ------ Life": a small label, a hairline, and one serif word, like the reference.
export function SectionHead({ label, word }) {
  return (
    <Reveal className="mb-8 flex items-center gap-4">
      <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-white">{label}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
      {word ? <span className="font-serif text-3xl text-white underline decoration-dotted decoration-1 underline-offset-[6px]">{word}</span> : null}
    </Reveal>
  );
}
