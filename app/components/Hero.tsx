"use client";

import React from "react";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { duration: 1.2, ease: "power3.out" },
      });

      tl.from(".title", { y: -50, opacity: 0 })
        .from(".subtitle", { y: 50, opacity: 0 }, "<0.13")
        .from(".cta", { y: 40, opacity: 0 }, "<0.15")
        .from(".left-content > *", { y: 50, opacity: 0, stagger: 0.15 }, "<0.2")
        .from(".right-section", { y: 50, opacity: 0 }, "-=0.4");
    },

    { scope: containerRef },
  );

  return (
    <section className="flex flex-col space-y-10" ref={containerRef}>
      <div className="flex flex-col space-y-3 items-center relative bg-[url('/Container-21.png')] bg-cover bg-center bg-no-repeat w-full h-[350px] flex items-center justify-center">
        <h1 className="text-4xl font-bold text-center title">
          Guidance for Success
        </h1>
        <p className="text-center subtitle">
          Unlock your potential with our comprehensive career counseling
          services.
        </p>
        <Button
          size="xl"
          className="bg-brand-primary px-6 rounded-none cta transition-none!"
        >
          Get Started
        </Button>
      </div>

      <div className="max-w-7xl hero-section w-full mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-8 lg:py-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-12 lg:gap-16 xl:gap-20">
          <div className="flex-1 left-content flex flex-col items-start text-left space-y-6 max-w-xl">
            <h2 className="font-heading left-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-text-main leading-[1.15] tracking-tight">
              Unlock Your Full Potential with Career Counseling
            </h2>
            <p className="font-body text-base left-paragraph sm:text-lg lg:text-xl text-text-muted leading-relaxed">
              At our career counseling platform, we are dedicated to helping
              individuals discover their true potential and achieve their
              professional goals. Our mission is to provide comprehensive
              guidance and resources to support your career development journey.
            </p>
            <div className="pt-2">
              <Button
                size="xl"
                className="bg-brand-primary left-button hover:bg-brand-primary-hover active:bg-brand-primary-active text-white font-semibold px-8 py-3 rounded-btn transition-colors shadow-md"
              >
                Learn More
              </Button>
            </div>
          </div>

          <div className="flex-1 w-full flex justify-center lg:justify-end right-section">
            <div className="relative w-full max-w-[600px] lg:max-w-[680px] xl:max-w-[740px] overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <Image
                src="/Container-20.png"
                width={900}
                height={850}
                className="w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-500"
                alt="possible"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
