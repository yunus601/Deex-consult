"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import TeamCard from "./ui/TeamCard";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const team = [
  {
    name: "John Doe",
    role: "Career Counselor",
    description:
      "John is a dedicated career counselor with expertise in resume writing and interview preparation.",
    image: "/about-john.png",
  },
  {
    name: "Jane Smith",
    role: "Career Coach",
    description:
      "Jane is a highly experienced career coach who specializes in job search strategies and skill development.",
    image: "/about-jane.png",
  },
  {
    name: "David Johnson",
    role: "Career Advisor",
    description:
      "David is a knowledgeable career advisor who provides expert guidance on career assessment and coaching.",
    image: "/about-david.png",
  },
  {
    name: "Sarah Thompson",
    role: "Job Search Specialist",
    description:
      "Sarah helps individuals find their dream jobs through effective strategies.",
    image: "/about-sarah.png",
  },
  {
    name: "Michael Johnson",
    role: "Resume Writer",
    description:
      "Michael has a talent for crafting resumes that stand out and get noticed by employers.",
    image: "/about-michael.png",
  },
  {
    name: "Emily Davis",
    role: "Resume Writer",
    description:
      "Emily helps individuals build confidence and master the art of successful interviews.",
    image: "/about-emily.png",
  },
  {
    name: "We're hiring",
    description: "Join our team of career counselors and support staff.",
    image: "/about-hiring-1.png",
    hiring: true,
  },
  {
    name: "We're hiring",
    description: "Join our team of career counselors and support staff.",
    image: "/about-hiring-2.png",
    hiring: true,
  },
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const guidanceRef = useRef<HTMLElement>(null);
  const teamRef = useRef<HTMLElement>(null);
  const hiringRef = useRef<HTMLElement>(null);
  const newsletterRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Hero Entrance
      const heroTl = gsap.timeline({
        defaults: { duration: 0.9, ease: "power3.out" },
      });
      heroTl.from(".about-hero-content > *", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
      });

      // Story Section
      gsap.from(".story-col", {
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      });

      // Guidance Section
      const guidanceTl = gsap.timeline({
        scrollTrigger: {
          trigger: guidanceRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });
      guidanceTl
        .from(".guidance-text > *", { x: -40, opacity: 0, stagger: 0.15 })
        .from(".guidance-img", { x: 40, opacity: 0, scale: 0.95 }, "<0.2");

      // Team Section
      const teamTl = gsap.timeline({
        scrollTrigger: {
          trigger: teamRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });
      teamTl
        .from(".team-header > *", { y: 30, opacity: 0, stagger: 0.15 })
        .from(".team-grid > *", { y: 50, opacity: 0, scale: 0.95, stagger: 0.1 }, "<0.2");

      // Hiring Section
      gsap.from(".hiring-content > *", {
        scrollTrigger: {
          trigger: hiringRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      });

      // Newsletter Section
      const newsTl = gsap.timeline({
        scrollTrigger: {
          trigger: newsletterRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });
      newsTl
        .from(".about-news-left > *", { x: -40, opacity: 0, stagger: 0.12 })
        .from(".about-news-img", { x: 40, opacity: 0, scale: 0.95 }, "<0.2");
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-canvas">
      <section
        ref={heroRef}
        className="relative min-h-[430px] overflow-hidden shadow-[0_3px_6px_rgba(18,15,40,0.12)] sm:min-h-[500px]"
      >
        <Image
          src="/about-hero.png"
          alt="Career counseling resources and guidance"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="about-hero-content absolute inset-0 flex flex-col items-center justify-center bg-white/5 px-6 pt-12 text-center">
          <h1 className="font-heading text-4xl font-bold text-[#383838] sm:text-5xl lg:text-[53px]">
            Unlock Your Potential
          </h1>
          <p className="mt-5 max-w-3xl text-sm text-black sm:text-base">
            Discover your passion and achieve your career goals with our
            comprehensive guidance
          </p>
          <Link href="#guidance" className="mt-8">
            <Button
              size="lg"
              className="rounded-[4px] border border-black bg-brand-primary px-7 text-white hover:bg-brand-primary-hover"
            >
              Learn More
            </Button>
          </Link>
        </div>
      </section>

      <section
        ref={storyRef}
        className="bg-canvas px-6 py-14 sm:px-8 lg:px-12 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <h2 className="story-col font-heading text-2xl font-bold leading-tight text-text-main sm:text-3xl">
            Providing career guidance and resources to individuals seeking
            development support.
          </h2>
          <p className="story-col text-sm leading-6 text-text-main sm:text-base">
            Our company has a rich history of helping individuals achieve their
            career goals. From our humble beginnings to our current success, we
            have continuously evolved to meet the changing needs of our clients.
            We take pride in our achievements and look forward to assisting you
            on your career journey.
          </p>
        </div>
      </section>

      <section
        id="guidance"
        ref={guidanceRef}
        className="bg-canvas px-6 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="guidance-text">
            <h2 className="max-w-xl font-heading text-3xl font-bold leading-tight text-text-main sm:text-4xl lg:text-[45px]">
              Guiding you towards a successful career path
            </h2>
            <p className="mt-7 max-w-xl text-sm leading-6 text-text-main sm:text-base">
              At our core, we believe in providing personalized career
              counseling services that empower individuals to make informed
              decisions and achieve their professional goals. With our team of
              experienced career coaches, we guide you towards a successful
              career path by offering comprehensive guidance, resources, and
              support.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Button
                size="lg"
                className="rounded-[4px] border border-black bg-brand-primary text-white hover:bg-brand-primary-hover"
              >
                Learn More
              </Button>
              <Link
                href="/sign-up"
                className="text-sm text-brand-primary hover:underline"
              >
                Sign Up
              </Link>
            </div>
          </div>
          <div className="guidance-img relative aspect-square overflow-hidden rounded-[4px] border-4 border-white shadow-[10px_10px_8px_rgba(23,26,31,0.12)]">
            <Image
              src="/about-signpost.png"
              alt="Signpost pointing toward career directions"
              fill
              sizes="(min-width: 1024px) 605px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section
        ref={teamRef}
        className="bg-canvas px-6 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <header className="team-header text-center">
            <h2 className="font-heading text-4xl font-bold text-text-main sm:text-5xl">
              Meet Our
            </h2>
            <p className="mt-3 text-sm font-bold text-black sm:text-base">
              Get to know our team of career counselors and support staff.
            </p>
          </header>
          <div className="team-grid mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <TeamCard key={`${member.name}-${member.image}`} {...member} />
            ))}
          </div>
        </div>
      </section>

      <section
        ref={hiringRef}
        className="bg-canvas px-6 py-14 text-center sm:px-8 lg:px-12 lg:py-20"
      >
        <div className="hiring-content">
          <h2 className="font-heading text-2xl font-bold text-text-main sm:text-3xl">
            We&apos;re hiring
          </h2>
          <p className="mt-3 text-sm text-text-main">
            Join the counselling journey with us
          </p>
          <Link href="/contact" className="mt-6 inline-block">
            <Button
              size="lg"
              className="rounded-[4px] border border-black bg-brand-primary px-6 text-white hover:bg-brand-primary-hover"
            >
              Open positions
            </Button>
          </Link>
        </div>
      </section>

      <section
        ref={newsletterRef}
        className="bg-[#9bd7f1] px-6 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="about-news-left">
            <h2 className="font-heading text-4xl font-bold leading-tight text-text-main sm:text-[46px]">
              Subscribe to our
              <br />
              Newsletter
            </h2>
            <p className="mt-5 text-base text-black">
              Stay updated with new resources and career tips
            </p>
            <form className="mt-10 flex max-w-[490px] flex-col gap-3 sm:flex-row">
              <label htmlFor="about-email" className="sr-only">
                Your email
              </label>
              <input
                id="about-email"
                name="email"
                type="email"
                required
                placeholder="Your email"
                className="h-[59px] min-w-0 flex-1 rounded-[4px] border border-[#202020] bg-white px-5 text-base outline-none placeholder:text-[#7a7b7e] focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
              />
              <button
                type="submit"
                className="h-[59px] rounded-[4px] border border-black bg-brand-primary px-7 text-base text-white hover:bg-brand-primary-hover"
              >
                Join now
              </button>
            </form>
            <p className="mt-3 text-[11px] text-[#4a4a4a]">
              By joining, you agree to our Terms and Conditions.
            </p>
          </div>
          <div className="about-news-img relative mx-auto aspect-[610/342] w-full max-w-[610px] overflow-hidden rounded-bl-[6px] rounded-br-[115px] rounded-t-[6px] mix-blend-multiply">
            <Image
              src="/about-newsletter.png"
              alt="Newsletter illustration"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
