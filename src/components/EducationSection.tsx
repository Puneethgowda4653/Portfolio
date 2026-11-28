import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS_LIST, EDUCATION_LIST } from '../data/content';

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-[#dadad3] bg-[#ffffff] py-16 transition-colors dark:border-[#2a2d35] dark:bg-[#111214]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="font-pin-display text-[28px] leading-[1.2] font-bold tracking-[-1.2px] text-[#000000] dark:text-[#ffffff]">
            Certifications &amp; Education
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education Cards */}
          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center gap-2 text-[14px] font-bold text-[#000000] dark:text-[#ffffff]">
              <GraduationCap className="h-4 w-4 text-[#e60023]" />
              Education
            </div>
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-[16px] bg-[#f6f6f3] p-5 dark:bg-[#1a1c20]"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-[17px] leading-[1.3] font-semibold text-[#000000] dark:text-[#ffffff]">
                    {edu.degree}
                  </h3>
                  <span className="rounded-full bg-[#ffffff] px-3 py-1 text-[12px] leading-none font-bold text-[#000000] dark:bg-[#24272f] dark:text-[#e5e5e0]">
                    {edu.year}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] text-[#62625b] dark:text-[#9ca3af]">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>

          {/* Certification Cards */}
          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center gap-2 text-[14px] font-bold text-[#000000] dark:text-[#ffffff]">
              <Award className="h-4 w-4 text-[#e60023]" />
              Certifications
            </div>
            {CERTIFICATIONS_LIST.map((cert) => (
              <div
                key={cert.name}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-[#f6f6f3] p-5 dark:bg-[#1a1c20]"
              >
                <div>
                  <h3 className="text-[16px] font-semibold text-[#000000] dark:text-[#ffffff]">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#62625b] dark:text-[#9ca3af]">
                    {cert.issuer}
                    {cert.year ? ` · ${cert.year}` : ''}
                  </p>
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pin-focus inline-flex h-9 items-center gap-1.5 rounded-[16px] bg-[#ffffff] px-3 text-[12px] font-bold text-[#000000] hover:bg-[#e5e5e0] dark:bg-[#24272f] dark:text-[#ffffff]"
                  >
                    Verify
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
