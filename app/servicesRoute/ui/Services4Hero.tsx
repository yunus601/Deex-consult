import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Services4Hero() {
  return (
    <section className="w-full bg-brand-primary text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-20 lg:px-12 lg:py-20">
        <h2 className="max-w-2xl font-heading text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
          Take Control of Your Career and Unlock Your Full Potential
        </h2>

        <div className="max-w-xl lg:pb-1">
          <p className="text-base leading-7 text-white/90 sm:text-lg">
            Our career counseling services are designed to help you navigate
            your career path with confidence and clarity. Let us help you
            discover your strengths, set meaningful goals, and build a future
            you are proud of.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                className="rounded-none border border-white bg-white px-6 text-brand-primary hover:bg-white/90"
              >
                Book a Session
              </Button>
            </Link>
            <Link
              href="/sign-up"
              className="text-base font-medium text-white underline decoration-white/60 underline-offset-4 transition-colors hover:text-white/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
