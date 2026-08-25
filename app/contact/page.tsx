"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import ContactForm from "./ui/ContactForm";
import Locations from "./ui/Locations";
import GhanaMapClient from "./ui/GhanaMapClient";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const infoRef = useRef<HTMLElement>(null);
  const formSectionRef = useRef<HTMLElement>(null);
  const newsletterRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Hero entrance
      gsap.from(".contact-hero-content > *", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
      });

      // Info + Map section
      const infoTl = gsap.timeline({
        scrollTrigger: {
          trigger: infoRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });
      infoTl
        .from(".contact-info-left > *", { x: -40, opacity: 0, stagger: 0.12 })
        .from(".contact-map", { x: 40, opacity: 0, scale: 0.95 }, "<0.2");

      // Contact Form section
      const formTl = gsap.timeline({
        scrollTrigger: {
          trigger: formSectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });
      formTl
        .from(".contact-connect-left > *", { x: -40, opacity: 0, stagger: 0.12 })
        .from(".contact-form-wrapper", { x: 40, opacity: 0, scale: 0.98 }, "<0.2");

      // Newsletter section
      const newsTl = gsap.timeline({
        scrollTrigger: {
          trigger: newsletterRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });
      newsTl
        .from(".contact-news-left > *", { x: -40, opacity: 0, stagger: 0.12 })
        .from(".contact-news-img", { x: 40, opacity: 0, scale: 0.95 }, "<0.2");
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-canvas">
      <section
        ref={heroRef}
        className="relative min-h-[420px] overflow-hidden shadow-[0_3px_6px_rgba(18,15,40,0.12)] sm:min-h-[520px]"
      >
        <Image
          src="/contact-hero.png"
          alt="Career counseling contact"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="contact-hero-content absolute inset-0 flex flex-col items-center justify-center bg-white/5 px-6 text-center">
          <h1 className="font-heading text-4xl font-bold text-[#383838] sm:text-5xl lg:text-[53px]">
            Unlock Your Potential
          </h1>
          <p className="mt-5 text-sm text-black sm:text-base">
            Welcome to our career counseling platform. We are here to guide you
            towards success.
          </p>
          <Link href="#contact" className="mt-8">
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
        ref={infoRef}
        className="bg-canvas px-6 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(180px,0.55fr)_minmax(0,1fr)] lg:gap-20">
          <div className="contact-info-left">
            <h2 className="font-heading text-3xl font-bold text-text-main sm:text-4xl">
              Contact Information
            </h2>
            <p className="mt-4 text-sm text-text-main">
              Reach out to us for any inquiries or assistance
            </p>
            <div className="mt-12 space-y-8">
              <div className="flex gap-4">
                <Mail className="mt-1 size-6" />
                <div>
                  <p className="text-base font-bold">Email</p>
                  <a
                    href="mailto:careercounseller@gmail.com"
                    className="text-sm text-text-main hover:text-brand-primary"
                  >
                    careercounseller@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 size-6" />
                <div>
                  <p className="text-base font-bold">Phone</p>
                  <a
                    href="tel:+911234567890"
                    className="text-sm text-text-main hover:text-brand-primary"
                  >
                    +911234567890
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="mt-1 size-6" />
                <div>
                  <p className="text-base font-bold">Office</p>
                  <p className="text-sm">Ghana</p>
                  <a
                    href="#locations"
                    className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-brand-primary"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-map relative aspect-[819/521] overflow-hidden rounded-[4px] border-4 border-white shadow-[10px_10px_8px_rgba(23,26,31,0.12)]">
            <GhanaMapClient label="Ghana office" zoom={6} />
          </div>
        </div>
      </section>

      <section
        id="contact"
        ref={formSectionRef}
        className="bg-canvas px-6 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(220px,0.55fr)_minmax(0,1fr)] lg:gap-20">
          <div className="contact-connect-left">
            <p className="text-sm text-text-main">Get Connected</p>
            <h2 className="mt-5 font-heading text-4xl font-bold text-text-main sm:text-5xl">
              Contact Us
            </h2>
            <p className="mt-4 text-base text-text-main">
              Have a question? Reach out to us today.
            </p>
            <div className="mt-14 space-y-7 text-sm">
              <p>
                <span className="block font-bold">Email Us</span>
                careercounseller@gmail.com
              </p>
              <p>
                <span className="block font-bold">Call Us</span>+911234567890
              </p>
              <p>
                <span className="block font-bold">Office</span>Ghana
              </p>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <ContactForm />
          </div>
        </div>
      </section>

      <div id="locations">
        <Locations />
      </div>

      <section
        ref={newsletterRef}
        className="bg-[#9bd7f1] px-6 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="contact-news-left">
            <h2 className="font-heading text-4xl font-bold leading-tight text-text-main sm:text-[46px]">
              Subscribe to our
              <br />
              Newsletter
            </h2>
            <p className="mt-5 text-base text-black">
              Stay updated with new resources and career tips
            </p>
            <form className="mt-10 flex max-w-[490px] flex-col gap-3 sm:flex-row">
              <label htmlFor="contact-email" className="sr-only">
                Your email
              </label>
              <input
                id="contact-email"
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
          <div className="contact-news-img relative mx-auto aspect-[610/342] w-full max-w-[610px] overflow-hidden rounded-bl-[6px] rounded-br-[115px] rounded-t-[6px] mix-blend-multiply">
            <Image
              src="/contact-newsletter.png"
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
