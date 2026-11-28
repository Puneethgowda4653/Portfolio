import { ABOUT_INFO, SITE_CONFIG } from '../data/content';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[#dadad3] bg-[#fbfbf9] py-16 transition-colors dark:border-[#2a2d35] dark:bg-[#14161a]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-[16px] bg-[#ffffff] p-6 sm:p-8 lg:grid-cols-12 dark:bg-[#1a1c20]">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-[32px] bg-[#f6f6f3] dark:bg-[#24272f]">
              <img
                src={SITE_CONFIG.portraits.bw}
                alt={`${SITE_CONFIG.name} monochrome portrait`}
                loading="lazy"
                className="aspect-[4/4.3] w-full scale-[1.14] object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <span className="text-[12px] font-bold tracking-wider text-[#e60023] uppercase dark:text-[#ff4d67]">
              About Me
            </span>
            <h2 className="font-pin-display mt-2 text-[28px] leading-[1.2] font-bold tracking-[-1.2px] text-[#000000] dark:text-[#ffffff]">
              {ABOUT_INFO.heading}
            </h2>
            <div className="mt-4 space-y-3 text-[16px] leading-[1.5] text-[#33332e] dark:text-[#d1d5db]">
              {ABOUT_INFO.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
