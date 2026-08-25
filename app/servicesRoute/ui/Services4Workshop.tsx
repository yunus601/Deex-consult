import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const workshopHighlights = [
  {
    title: "Expert-Led Workshops",
    description: "Learn from industry experts with years of experience.",
    icon: "/services4-workshop-round-table.png",
  },
  {
    title: "Interactive Learning Environment",
    description: "Engage in hands-on activities and group discussions.",
    icon: "/services4-workshop-interactive.png",
  },
  {
    title: "Practical Skills for Real World Success",
    description: "Acquire practical skills that can be immediately applied.",
    icon: "/services4-workshop-skills.png",
  },
];

export default function Services4Workshop() {
  return (
    <section className="w-full bg-canvas shadow-[0_3px_6px_rgba(18,15,40,0.12)]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <header className="mx-auto max-w-[746px] text-center">
          <h2 className="font-heading text-3xl font-bold leading-tight text-text-main sm:text-4xl lg:text-[46px] lg:leading-[1.26]">
            Unlock Your Potential with Skill
            <br className="hidden sm:block" /> Development Workshops
          </h2>
          <p className="mx-auto mt-5 max-w-[697px] text-sm leading-7 text-[#565d6d] sm:mt-6 sm:text-base">
            Our skill development workshops are designed to equip you with the
            tools and knowledge needed to excel in your career. Join us to gain
            valuable insights, enhance your skills, and take your professional
            growth to new heights.
          </p>
        </header>

        <div className="mx-auto mt-12 grid max-w-[1255px] grid-cols-1 gap-12 text-center sm:mt-16 md:grid-cols-3 md:gap-8 lg:mt-36 lg:gap-12">
          {workshopHighlights.map((highlight) => (
            <article
              key={highlight.title}
              className="flex flex-col items-center"
            >
              <Image
                src={highlight.icon}
                alt=""
                width={51}
                height={51}
                className="h-[51px] w-[51px] object-contain"
              />
              <h3 className="mx-auto mt-7 max-w-[360px] font-heading text-xl font-bold leading-[1.2] text-text-main sm:text-2xl">
                {highlight.title}
              </h3>
              <p className="mx-auto mt-5 max-w-[390px] text-xs leading-6 text-[#565d6d] sm:text-sm">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 sm:mt-12">
          <Link href="/sign-up">
            <Button className="h-[61px] w-[88px] rounded-[4px] border border-black bg-brand-primary px-0 text-base font-normal text-white hover:bg-brand-primary-hover">
              Join
            </Button>
          </Link>
          <Link
            href="#learn-more"
            className="inline-flex items-center gap-2 px-1 text-[15px] text-brand-primary transition-colors hover:text-brand-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            Learn More
            <Image
              src="/services4-workshop-arrow.png"
              alt=""
              width={13}
              height={18}
              className="h-[18px] w-[13px] object-contain"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
