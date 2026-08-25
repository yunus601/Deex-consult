import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Effective Strategies for Job Search Success",
    description:
      "Our Job Search Strategies service provides expert guidance and proven techniques to help you find your dream job.",
    icon: "/services6-tap.png",
    arrow: "/services6-arrow-1.png",
  },
  {
    title: "Unlock Your Career Potential with Our Services",
    description:
      "Our comprehensive range of services is designed to empower you in your career journey.",
    icon: "/services6-directions.png",
    arrow: "/services6-arrow-2.png",
  },
  {
    title: "Personalized Career Guidance Tailored to You",
    description:
      "Our team of experienced career coaches will provide individualized support to help you achieve your professional goals.",
    icon: "/services6-option.png",
    arrow: "/services6-arrow-3.png",
  },
];

export default function Services6() {
  return (
    <section className="w-full bg-canvas">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 py-16 sm:px-8 sm:py-20 md:grid-cols-3 md:gap-8 lg:px-12 lg:py-28">
        {services.map((service) => (
          <article
            key={service.title}
            className="flex flex-col items-center text-center"
          >
            <Image
              src={service.icon}
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <h2 className="mt-7 max-w-[392px] font-heading text-2xl font-bold leading-[1.17] text-text-main sm:text-3xl">
              {service.title}
            </h2>
            <p className="mt-6 max-w-[390px] text-sm leading-6 text-text-main sm:text-base">
              {service.description}
            </p>
            <div className="mt-7 flex items-center gap-2">
              <Button
                size="lg"
                className="h-[59px] min-w-[141px] rounded-[4px] border border-black bg-brand-primary px-5 text-base font-normal text-white hover:bg-brand-primary-hover"
              >
                Learn More
              </Button>
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 px-1 text-base text-brand-primary transition-colors hover:text-brand-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                Sign Up
                <Image
                  src={service.arrow}
                  alt=""
                  width={13}
                  height={18}
                  className="h-[18px] w-[13px] object-contain"
                />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
