"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { useRef } from "react";
import AppsAccordion from "./AppsAccordion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FAQS() {
  const containerRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const bannerTl = gsap.timeline({
        scrollTrigger: {
          trigger: bannerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });

      bannerTl
        .from(".faq-banner-h2", { x: -50, opacity: 0 })
        .from(".faq-banner-right > *", { x: 40, opacity: 0, stagger: 0.15 }, "<0.2");

      const faqTl = gsap.timeline({
        scrollTrigger: {
          trigger: faqRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });

      faqTl
        .from(".faq-left > *", { y: 40, opacity: 0, stagger: 0.15 })
        .from(".faq-right", { y: 40, opacity: 0, scale: 0.98 }, "<0.2");
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="w-full">
      <div
        ref={bannerRef}
        className="max-w-7xl w-full mx-auto bg-brand-accent text-text-main px-6 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-16 flex flex-col sm:flex-row justify-between items-center gap-10 sm:gap-12 lg:gap-16 xl:gap-20"
      >
        <h2 className="faq-banner-h2 text-3xl font-bold text-text-main sm:text-4xl lg:text-5xl flex-1 tracking-wider leading-tight text-center sm:text-left">
          Unlock Your CareerPotential Today.
        </h2>
        <div className="faq-banner-right">
          <p className="text-text-main text-base sm:text-lg lg:text-xl ">
            Discover the path to your dream career with our comprehensive carer
            counseling services.
          </p>
          <div className="flex  mx-auto w-full sm:w-auto justify-center sm:justify-start gap-4 mt-4">
            <Link href="/">
              <Button
                className={
                  "rounded-none bg-black text-white px-4.5 hover:bg-gray-800"
                }
                size="lg"
              >
                Book
              </Button>
            </Link>
            <Link href="/">
              <Button
                className={
                  "rounded-none bg-white text-text-main px-4.5 hover:bg-gray-100"
                }
                size="lg"
              >
                Sign up
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <div
        ref={faqRef}
        className="max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-16 flex flex-col lg:flex-row justify-between items-start gap-10 sm:gap-12 lg:gap-16 xl:gap-20"
      >
        <div className="faq-left flex flex-col items-center lg:items-start gap-2 sm:gap-4 lg:max-w-sm">
          <h3 className="text-2xl font-bold text-text-main sm:text-3xl">
            FAQS
          </h3>
          <p className="text-text-main text-base sm:text-sm lg:text-md">
            Find answers to common questions about our career counseling
          </p>
          <Button className="rounded-none bg-black text-white px-4.5" size="xl">
            Contact
          </Button>
        </div>
        <div className="faq-right w-full flex-1">
          <AppsAccordion />
        </div>
      </div>
    </section>
  );
}
