import Image from "next/image";

export default function Services2() {
  return (
    <section className="w-full bg-canvas">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.95fr)] lg:gap-14 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-6">
          <article className="border border-dashed border-brand-secondary px-4 py-3 text-center">
            <h2 className="font-heading text-xl font-bold leading-tight text-text-main sm:text-2xl">
              Unlock Your Career Potential
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text-main/75">
              Our professional resume writing service will help you stand out
              from the competition and land your dream job. Our expert writers
              will craft a customized resume that highlights your skills and
              achievements tailored to the specific jobs you&apos;re applying
              for.
            </p>
          </article>
          <article className="border border-dashed border-brand-secondary px-4 py-3 text-center">
            <h2 className="font-heading text-xl font-bold leading-tight text-text-main sm:text-2xl">
              Get Noticed by Employers
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text-main/75">
              With our resume writing service, you&apos;ll have a professional
              document that showcases your qualifications and catches the
              attention of hiring managers. We&apos;ll optimize your resume with
              industry-specific keywords and formatting to ensure it passes
              through applicant tracking systems.
            </p>
          </article>
          <article className="border border-dashed border-brand-secondary px-4 py-3 text-center">
            <h2 className="font-heading text-xl font-bold leading-tight text-text-main sm:text-2xl">
              Customized for Your Needs
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text-main/75">
              Our resume writing process begins with a comprehensive
              consultation to understand your career goals, experience, and
              achievements. We&apos;ll then create a personalized resume that
              effectively communicates your unique value proposition and
              positions you as the ideal candidate.
            </p>
          </article>
        </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-lg">
          <Image
            src="/card-2.jpg"
            alt="Resume and laptop prepared for a job application"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
