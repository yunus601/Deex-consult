"use client";

import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeartHandshake } from "lucide-react";
import Image from "next/image";
import React from "react";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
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

      tl.from(".left-column", { x: -50, opacity: 0 });
      tl.from(".right-column > h2", { x: 50, opacity: 0 }, "<0.15");
      tl.from(".right-column > p", { x: 50, opacity: 0 }, "<0.15").from(
        ".badges > *",
        {
          y: 50,
          opacity: 0,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scale: 0.95,
        },
        "<0.2",
      );
    },
    { scope: containerRef },
  );
  return (
    <section className="w-full services-section" ref={containerRef}>
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-12 lg:gap-16 xl:gap-20">
          {/* Left Column: Services Image */}
          <div className="flex-1 w-full flex justify-center lg:justify-start left-column">
            <div className="relative w-full max-w-[600px] lg:max-w-[680px] overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
              <Image
                src="/services-image.png"
                width={610}
                height={600}
                alt="Services"
                className="w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-500"
                priority
              />
            </div>
          </div>

          {/* Right Column: Text & Features List */}
          <div className="flex-1 flex flex-col items-start text-left space-y-4 max-w-xl right-column">
            <h2 className="font-heading title font-bold text-3xl sm:text-2xl lg:text-3xl text-text-main leading-[1.15] tracking-tight">
              Discover Your True Potential with Our Career Assessment and Resume
              Writing Services
            </h2>
            <p className="font-body subtitle text-base sm:text-lg lg:text-xl text-text-muted leading-relaxed">
              At our career counseling website, we offer comprehensive services
              to help you assess your career path and create a compelling
              resume.
            </p>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 badges sm:grid-cols-3 gap-4 pt-4 w-full feature-highlights">
              <div className="flex  items-center gap-2.5 text-text-main font-medium text-sm sm:text-base">
                <HeartHandshake className="w-5 h-5 text-brand-primary flex-shrink-0" />
                <span>Career Assessment</span>
              </div>
              <div className="flex items-center gap-2.5 text-text-main font-medium text-sm sm:text-base">
                <HeartHandshake className="w-5 h-5 text-brand-primary flex-shrink-0" />
                <span>Resume Writing</span>
              </div>
              <div className="flex items-center gap-2.5 text-text-main font-medium text-sm sm:text-base">
                <HeartHandshake className="w-5 h-5 text-brand-primary flex-shrink-0" />
                <span>Interview Preparation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
