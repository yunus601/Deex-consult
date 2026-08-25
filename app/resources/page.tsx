"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import FeaturedResources from "./ui/FeaturedResources";
import ResourceCard from "./ui/ResourceCard";
import ResourcesFAQ from "./ui/ResourcesFAQ";
import ResourcesNewsletter from "./ui/ResourcesNewsletter";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const libraryResources = [
  [
    "How to Find Your Dream Job",
    "Discover actionable tips and strategies to land your dream job.",
    "/resource-library-dream-job.png",
  ],
  [
    "Building Essential Skills for Career Growth",
    "Develop the skills you need to advance in your chosen career.",
    "/resource-library-skills.png",
  ],
  [
    "Navigating Career Transitions Successfully",
    "Learn how to smoothly transition to a new career path.",
    "/resource-library-transitions.png",
  ],
  [
    "Finding Work-Life Balance in a Demanding Career",
    "Discover strategies to achieve work-life balance and avoid burnout.",
    "/resource-library-balance.png",
  ],
  [
    "Maximizing Your Potential in the Workplace",
    "Learn how to excel in your current job and reach new heights.",
    "/resource-library-workplace.png",
  ],
  [
    "Overcoming Career Challenges with Resilience",
    "Discover strategies to bounce back from setbacks and thrive.",
    "/resource-library-resilience.png",
  ],
];

const features = [
  [
    "Career Development Resources",
    "Access a wide range of career development tools and resources.",
    "/resource-feature-library.png",
  ],
  [
    "Job Search Strategies",
    "Learn effective job search strategies to land your dream job.",
    "/resource-feature-search.png",
  ],
  [
    "Expert Career Guidance",
    "Get personalized career guidance from our team of experts.",
    "/resource-feature-career.png",
  ],
];

export default function ResourcesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const libraryRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Hero entrance
      gsap.from(".resources-hero-content > *", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
      });

      // Library section
      const libTl = gsap.timeline({
        scrollTrigger: {
          trigger: libraryRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });
      libTl
        .from(".library-header > *", { y: 30, opacity: 0, stagger: 0.12 })
        .from(".library-grid > *", { y: 40, opacity: 0, scale: 0.96, stagger: 0.12 }, "<0.2");

      // Features section
      const featTl = gsap.timeline({
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });
      featTl
        .from(".features-header > *", { y: 30, opacity: 0, stagger: 0.12 })
        .from(".features-grid > *", { y: 40, opacity: 0, stagger: 0.15 }, "<0.2");
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-canvas">
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-white shadow-[0_3px_6px_rgba(18,15,40,0.12)]"
      >
        <div className="relative min-h-[360px]">
          <Image
            src="/resource-hero.png"
            alt="Career counseling resources"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="resources-hero-content absolute inset-0 flex flex-col items-center justify-center bg-white/10 px-6 text-center">
            <h1 className="font-heading text-4xl font-bold text-[#383838] sm:text-5xl">
              Unlock Your Potential
            </h1>
            <p className="mt-4 text-sm text-black sm:text-base">
              Explore our comprehensive career counseling resources and
              guidance.
            </p>
            <Link href="#featured" className="mt-7">
              <Button
                size="lg"
                className="rounded-[4px] border border-black bg-brand-primary px-6 text-white hover:bg-brand-primary-hover"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <FeaturedResources />

      <section
        ref={libraryRef}
        className="bg-canvas px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <header className="library-header text-center">
            <h2 className="font-heading text-4xl font-bold text-text-main sm:text-[45px]">
              Discover Our Resource Library
            </h2>
            <p className="mt-4 text-base text-text-main/75">
              Explore our collection of valuable resources
            </p>
          </header>
          <div className="library-grid mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {libraryResources.map(([title, description, image]) => (
              <ResourceCard
                key={title}
                title={title}
                description={description}
                image={image}
              />
            ))}
          </div>
          <div className="mt-14 text-center">
            <Button
              size="lg"
              className="rounded-[4px] border border-black bg-brand-primary px-7 text-white hover:bg-brand-primary-hover"
            >
              View all
            </Button>
          </div>
        </div>
      </section>

      <section
        ref={featuresRef}
        className="px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl text-center">
          <div className="features-header">
            <h2 className="mx-auto max-w-3xl font-heading text-4xl font-bold leading-tight text-text-main sm:text-5xl">
              Unlock Your Potential with Career Counseling
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-text-main/75">
              Our comprehensive resources can help you navigate your career
              development journey and optimize your job search strategies.
            </p>
          </div>
          <div className="features-grid mt-14 grid gap-12 md:grid-cols-3">
            {features.map(([title, description, image]) => (
              <article key={title} className="flex flex-col items-center">
                <Image
                  src={image}
                  alt=""
                  width={50}
                  height={50}
                  className="h-[50px] w-[50px] object-contain"
                />
                <h3 className="mt-6 max-w-xs font-heading text-2xl font-bold text-text-main">
                  {title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-6 text-text-main/75">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-14 flex items-center justify-center gap-3">
            <Button
              size="lg"
              className="rounded-[4px] border border-black bg-brand-primary px-7 text-white hover:bg-brand-primary-hover"
            >
              Learn More
            </Button>
            <Link
              href="/sign-up"
              className="text-base text-brand-primary hover:text-brand-primary-hover"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </section>

      <ResourcesFAQ />
      <ResourcesNewsletter />
    </div>
  );
}
