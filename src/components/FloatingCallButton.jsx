import { Phone } from "lucide-react";


export default function FloatingCallButton() {
  const phoneNumber = "+254741144959";
  const displayNumber = "0741 144 959";

  return (
    <a
      href={`tel:${phoneNumber}`}
      aria-label={`Call KuiTech Solutions at ${displayNumber}`}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 rounded-full border border-sky-400/40 bg-sky-500 px-4 py-3.5 text-slate-950 shadow-lg shadow-sky-500/30 transition-all duration-300 hover:scale-105 hover:bg-sky-400 sm:right-7 sm:bottom-7"
    >
      {/* Subtle Ambient Pulse Ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-sky-400/30 [animation-duration:2.5s]"
      />

      <Phone className="h-5 w-5 fill-slate-950/15 transition-transform duration-300 group-hover:rotate-12" />

      <span className="hidden text-sm font-bold tracking-tight sm:inline">
        Call {displayNumber}
      </span>
    </a>
  );
}
