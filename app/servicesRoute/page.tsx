"use client";

import { Button } from "@/components/ui/button";
import React, { useRef } from "react";
import HeroS from "./ui/HeroS";
import Services3 from "./ui/Services3";
import Services4 from "./ui/Services4";
import Services4FAQ from "./ui/Services4FAQ";
import Services4Hero from "./ui/Services4Hero";
import Services4Workshop from "./ui/Services4Workshop";
import Services5 from "./ui/Services5";
import Services6 from "./ui/Services6";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Page() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Banner entrance
      const bannerTl = gsap.timeline({
        defaults: { duration: 0.9, ease: "power3.out" },
      });
      bannerTl.from(".services-banner-content > *", {
        y: 35,
        opacity: 0,
        stagger: 0.15,
      });

      // Stagger each section on scroll
      const sections = gsap.utils.toArray<HTMLElement>(".service-section-wrap");
      sections.forEach((sec) => {
        gsap.from(sec, {
          scrollTrigger: {
            trigger: sec,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          y: 45,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full space-y-30">
      <div
        ref={bannerRef}
        className="services-banner-content flex flex-col space-y-3 items-center relative bg-[url('/Container-21.png')] bg-cover bg-center bg-no-repeat w-full h-[350px] flex items-center justify-center"
      >
        <h1 className="text-4xl font-bold text-center">Guidance for Success</h1>
        <p className="text-center">
          Unlock your potential with our comprehensive career counseling
          services.
        </p>
        <Button size="xl" className="bg-brand-primary px-6 rounded-none">
          Get Started
        </Button>
      </div>
      <div className="service-section-wrap">
        <HeroS />
      </div>
      <div className="service-section-wrap">
        <Services3 />
      </div>
      <div className="service-section-wrap">
        <Services4 />
      </div>
      <div className="service-section-wrap">
        <Services5 />
      </div>
      <div className="service-section-wrap">
        <Services6 />
      </div>
      <div className="service-section-wrap">
        <Services4Workshop />
      </div>
      <div className="service-section-wrap">
        <Services4Hero />
      </div>
      <div className="service-section-wrap">
        <Services4FAQ />
      </div>
    </div>
  );
}
