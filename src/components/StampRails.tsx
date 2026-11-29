export function StampRails() {
  const stamps = [
    // Terminal seal
    (key: number) => (
      <svg key={key} viewBox="0 0 44 44" className="h-10 w-10 text-[#e35342]/75">
        <rect x="3" y="3" width="38" height="38" rx="6" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 16l6 6-6 6M22 28h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    // Neural graph diamond
    (key: number) => (
      <svg key={key} viewBox="0 0 44 44" className="h-10 w-10 text-[#e35342]/75">
        <polygon points="22,3 41,22 22,41 3,22" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="22" cy="14" r="2.6" fill="currentColor" />
        <circle cx="15" cy="26" r="2.6" fill="currentColor" />
        <circle cx="29" cy="26" r="2.6" fill="currentColor" />
        <path d="M22 14l-7 12M22 14l7 12M15 26h14" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    // Cloud container stamp
    (key: number) => (
      <svg key={key} viewBox="0 0 44 44" className="h-10 w-10 text-[#e35342]/75">
        <rect x="3" y="3" width="38" height="38" rx="6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeDasharray="4 2" />
        <path d="M14 27h16a5 5 0 0 0 .5-9.98 6.5 6.5 0 0 0-12.5-1.5A4.5 4.5 0 0 0 14 27Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
    // Server rack seal
    (key: number) => (
      <svg key={key} viewBox="0 0 44 44" className="h-10 w-10 text-[#e35342]/75">
        <circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <rect x="13" y="13" width="18" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <rect x="13" y="24" width="18" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="16.5" r="1" fill="currentColor" />
        <circle cx="17" cy="27.5" r="1" fill="currentColor" />
      </svg>
    ),
  ];

  const rows = Array.from({ length: 14 }, (_, i) => i);

  return (
    <>
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-0 bottom-0 left-3 z-10 hidden flex-col items-center justify-around py-6 opacity-65 2xl:flex"
      >
        {rows.map((idx) => stamps[idx % stamps.length](idx))}
      </aside>
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-3 bottom-0 z-10 hidden flex-col items-center justify-around py-6 opacity-65 2xl:flex"
      >
        {rows.map((idx) => stamps[(idx + 2) % stamps.length](idx))}
      </aside>
    </>
  );
}
