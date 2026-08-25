import Image from "next/image";

const resumeHighlights = [
  {
    title: "Unlock Your Career Potential",
    description:
      "Our professional resume writing service will help you stand out from the competition and land your dream job. Our expert writers will craft a customized resume that highlights your skills and achievements tailored to the specific jobs you're applying for.",
  },
  {
    title: "Get Noticed by Employers",
    description:
      "With our resume writing service, you'll have a professional document that showcases your qualifications and catches the attention of hiring managers. We'll optimize your resume with industry-specific keywords and formatting to ensure it passes through applicant tracking systems.",
  },
  {
    title: "Customized for Your Needs",
    description:
      "Our resume writing process begins with a comprehensive consultation to understand your career goals, experience, and achievements. We'll then create a personalized resume that effectively communicates your unique value proposition and positions you as the ideal candidate.",
  },
];

export default function Services3() {
  return (
    <section className="w-full bg-canvas">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-8 sm:gap-12 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16 lg:px-12 lg:py-16">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-6 text-center lg:mx-0">
          {resumeHighlights.map((highlight) => (
            <article key={highlight.title}>
              <h2 className="font-heading text-xl font-bold leading-tight text-text-main sm:text-2xl">
                {highlight.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#474747] sm:text-sm">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-115 overflow-hidden rounded-[14px] shadow-[8px_8px_5px_1px_rgba(23,26,31,0.2)] lg:mx-0 lg:ml-auto">
          <Image
            src="/services2.jpg"
            alt="Professional wearing a suit while preparing for a career opportunity"
            fill
            sizes="(min-width: 1024px) 460px, 90vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
