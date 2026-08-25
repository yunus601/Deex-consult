"use client";

import gsap from "gsap";

import React from "react";
import AppCard from "./AppCard";
import { Button } from "@/components/ui/button";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cardData = [
  {
    image: "/card-1.jpg",
    serviceName: "Career",
    time: "5 mins read",
    title: "Unlock Your Potential withCareer Coaching",
    description:
      "Discover the benefits of career coaching and howit can help you succeed.",
  },
  {
    image: "/card-2.jpg",
    serviceName: "Job",
    time: "3 mins read",
    title: "Crafting the Perfect Resume",
    description:
      "Learn the essential tips for creating a standout resume that catches the eye of hiring managers.",
  },
  {
    image: "/card-3.jpg",
    serviceName: "Interview",
    time: "7 mins read",
    title: "Mastering the Job Interview",
    description:
      "Get ready for your next job interview with our expert tips and strategies.",
  },
];

gsap.registerPlugin(ScrollTrigger);

export default function Servivecards() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const tl = gsap.timeline({
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".title", { y: 50, opacity: 0 });
      tl.from(".subtitle", { y: 50, opacity: 0 }, "<0.15");
      tl.from(".cards > *", { y: 50, opacity: 0, stagger: 0.2 }, "<0.15").from(
        ".btn",
        { y: 50, opacity: 0, scale: 0.95 },
        "<0.15",
      );
    },
    { scope: containerRef },
  );
  return (
    <section className="w-full services-section" ref={containerRef}>
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
        <h2 className="text-center title font-heading font-bold text-3xl sm:text-2xl lg:text-3xl text-text-main leading-[1.15] tracking-tight">
          Discover Career Insights Today
        </h2>
        <p className="text-lg subtitle font-light font-body  text-center mt-2">
          Stay updated with our latest career advice and industy insights.
        </p>
        <div className="grid cards grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mt-6">
          {cardData.map((card, index) => (
            <AppCard key={index} {...card} />
          ))}
        </div>
        <Button
          className={
            "bg-brand-primary px-6 rounded-none mx-auto mt-6 block transition-none! btn"
          }
          size="xl"
        >
          View all
        </Button>
      </div>
    </section>
  );
}
