import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const interviewServices = [
  {
    title: "Expert Interview Coaching",
    image: "/interview-source-4.jpeg",
    alt: "Career coach speaking with a client during an interview session",
    description:
      "Our team of experienced career coaches will provide personalized interview coaching tailored to your specific needs",
  },
  {
    title: "Mock Interviews and Feedback",
    image: "/interview-source-3.jpeg",
    alt: "Career coach reviewing interview notes with a client",
    description:
      "Practice your interview skills with our mock interviews and receive valuable feedback to improve your performance.",
  },
  {
    title: "Effective Interview Strategies",
    image: "/interview-source-2.jpeg",
    alt: "Career coach writing notes during an interview preparation session",
    description:
      "Learn proven strategies and techniques to confidently answer interview questions and stand out from other candidates",
  },
];

export default function Services4() {
  return (
    <section className="w-full bg-canvas">
      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <header className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-text-main sm:text-4xl">
            Prepare for Successful Job
            <br className="hidden sm:block" /> Interviews with Us
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-text-main/70 sm:text-base">
            Our Interview Preparation service provides you with the skills and
            confidence you need to excel in job interviews. Our experienced team
            of career coaches will guide you through mock interviews, provide
            valuable feedback, and help you develop effective interview
            strategies.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-12 md:grid-cols-3 md:gap-6 lg:gap-8">
          {interviewServices.map((service) => (
            <article key={service.title} className="text-center">
              <div className="relative aspect-405/231 overflow-hidden rounded-lg border-4 border-white shadow-[8px_8px_7px_rgba(0,0,0,0.2)]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 768px) 31vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mx-auto mt-5 max-w-xs font-heading text-xl font-bold leading-tight text-text-main sm:text-2xl">
                {service.title}
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-text-main/70 sm:text-sm">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 sm:mt-10">
          <Button
            size="lg"
            className="h-10 rounded-lg border border-black bg-brand-primary px-5 text-sm font-normal text-white hover:bg-brand-primary-hover"
          >
            Learn More
          </Button>
          <Link
            href="/sign-up"
            className="inline-flex h-10 items-center gap-1 px-1 text-sm text-brand-primary transition-colors hover:text-brand-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            Sign Up
            <Image src="/interview-arrow.svg" alt="" width={10} height={12} />
          </Link>
        </div>
      </div>
    </section>
  );
}
