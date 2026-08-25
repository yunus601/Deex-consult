import Image from "next/image";
import Link from "next/link";

const resources = [
  {
    title: "Unlock Your Potential with Career Coaching",
    description:
      "Get expert guidance to advance your career and achieve your goals.",
    image: "/resource-featured-coaching.png",
    featured: true,
  },
  {
    title: "Master the Art of Resume Writing",
    description: "Learn how to create a professional and impactful resume.",
    image: "/resource-featured-resume.png",
  },
  {
    title: "Ace Your Job Interviews with Confidence",
    description: "Prepare for interviews with practical expert tips.",
    image: "/resource-featured-interviews.png",
  },
  {
    title: "Uncover Effective Job Search Strategies",
    description:
      "Discover actionable tips and strategies to land your dream job.",
    image: "/resource-featured-search.png",
  },
];

function ReadMore() {
  return (
    <Link
      href="#resource"
      className="mt-4 inline-flex items-center gap-2 text-sm text-text-main hover:text-brand-primary"
    >
      Read more
      <Image src="/Arrow point to right.png" alt="" width={12} height={12} />
    </Link>
  );
}

export default function FeaturedResources() {
  const [featured, ...secondary] = resources;

  return (
    <section
      id="featured"
      className="bg-canvas px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl font-heading text-4xl font-bold leading-tight text-text-main sm:text-5xl">
          Discover Our Featured Resources
        </h2>
        <p className="mt-5 text-base text-text-main">
          Explore our top eBooks, Worksheets, and Templates.
        </p>
        <h3 className="mt-16 font-heading text-2xl font-bold text-text-main">
          Browse Featured Blog Posts
        </h3>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,626px)_minmax(0,1fr)] lg:gap-10">
          <article>
            <div className="relative aspect-[626/422] overflow-hidden rounded-[4px] border-4 border-white shadow-[10px_10px_8px_rgba(23,26,31,0.25)]">
              <Image
                src={featured.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 626px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#565d6d]">
              <span className="rounded-[3px] border border-text-main bg-brand-accent px-2 py-1 text-text-main">
                Career
              </span>
              <span>5 min read</span>
            </div>
            <h3 className="mt-3 max-w-xl font-heading text-2xl font-bold leading-tight text-text-main sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#565d6d]">
              {featured.description}
            </p>
            <ReadMore />
          </article>

          <div className="flex flex-col gap-6">
            {secondary.map((resource) => (
              <article
                key={resource.title}
                className="grid grid-cols-[132px_minmax(0,1fr)] gap-4 sm:grid-cols-[207px_minmax(0,1fr)] sm:gap-5"
              >
                <div className="relative aspect-square overflow-hidden rounded-[4px] border-4 border-white shadow-[10px_10px_8px_rgba(23,26,31,0.18)]">
                  <Image
                    src={resource.image}
                    alt=""
                    fill
                    sizes="207px"
                    className="object-cover"
                  />
                </div>
                <div className="self-center">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#565d6d]">
                    <span className="rounded-[3px] border border-text-main bg-brand-accent px-2 py-1 text-text-main">
                      Career
                    </span>
                    <span>5 min read</span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold leading-tight text-text-main sm:text-xl">
                    {resource.title}
                  </h3>
                  <p className="mt-2 text-sm leading-5 text-[#565d6d]">
                    {resource.description}
                  </p>
                  <ReadMore />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
