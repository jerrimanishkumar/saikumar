export function AtFloatingPill() {
  return (
    <a
      href="#contact"
      className="fixed bottom-5 right-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-lime/45 bg-[#0b0f06]/90 py-1.5 pl-2 pr-4 text-[13px] font-semibold text-white shadow-[0_0_34px_-6px_rgba(200,255,46,0.55)] backdrop-blur-md transition-colors duration-200 hover:border-lime hover:text-lime md:bottom-7 md:right-7"
    >
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-full border border-lime/50 bg-lime/10 font-at text-[13px] font-extrabold text-lime"
      >
        M
      </span>
      <span className="hidden sm:inline">Let&apos;s connect</span>
      <span className="sm:hidden">Connect</span>
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-lime shadow-[0_0_10px_rgba(200,255,46,0.9)]"
      />
    </a>
  )
}
