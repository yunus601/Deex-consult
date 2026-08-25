"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const contactDetails = [
  {
    label: "Email",
    value: "careercounsellor@gmail.com",
    description: "For immediate inquiries and support needs",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+911234567890",
    description: "Contact us for any questions or assistance",
    icon: Phone,
  },
  {
    label: "Office",
    value: "Pune",
    description: "Visit our office during business hours",
    icon: MapPin,
  },
];

export default function Newsletter() {
  const containerRef = useRef<HTMLElement>(null);
  const newsletterBoxRef = useRef<HTMLDivElement>(null);
  const contactGridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const boxTl = gsap.timeline({
        scrollTrigger: {
          trigger: newsletterBoxRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });

      boxTl
        .from(".newsletter-header > *", { y: 30, opacity: 0, stagger: 0.15 })
        .from(".newsletter-form", { y: 30, opacity: 0, scale: 0.98 }, "<0.2");

      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: contactGridRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        defaults: { duration: 0.8, ease: "power3.out" },
      });

      contactTl.from(".contact-col", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="w-full bg-canvas text-text-main">
      <div
        ref={newsletterBoxRef}
        className="border-y-2 border-brand-primary bg-brand-accent px-6 py-12 sm:px-8 sm:py-16 lg:px-12"
      >
        <div className="mx-auto max-w-7xl text-center ">
          <div className="newsletter-header">
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Join Our Newsletter for Updates
            </h2>
            <p className="mt-3 max-w-xl text-sm text-text-main/75 mx-auto">
              Stay informed with the latest career tips and platform updates.
            </p>
          </div>
          <form className="newsletter-form mt-6 flex max-w-md flex-col gap-3 sm:flex-row text-center mx-auto">
            <label className="sr-only" htmlFor="newsletter-email">
              Your email address
            </label>
            <div className="relative flex-1 text-center">
              <input
                id="newsletter-email"
                name="email"
                type="email"
                placeholder="Your Email Here"
                required
                className="h-11 w-full border border-text-main/30 bg-white px-3 pr-10 text-sm text-text-main outline-none placeholder:text-text-muted focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
              />
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-text-main"
              />
            </div>
            <button
              type="submit"
              className="h-11 shrink-0 bg-brand-primary px-5 text-sm font-medium text-white transition-colors hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:ring-offset-brand-accent"
            >
              Get Started
            </button>
          </form>
          <p className="mt-2 text-xs text-text-main/55">
            By joining, you agree to our Terms and Conditions.
          </p>
        </div>
      </div>

      <div
        ref={contactGridRef}
        className="mx-auto grid  max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:px-8 md:grid-cols-3 md:gap-8 lg:px-12 lg:py-16"
      >
        {contactDetails.map(({ label, value, description, icon: Icon }) => (
          <div key={label} className="contact-col">
            <Icon size={24} className="mb-2 " />
            <h3 className="mt-3 font-heading text-xl font-bold">{label}</h3>
            <p className="mt-2 text-sm text-text-main/75">{description}</p>
            <a
              href={
                label === "Email"
                  ? `mailto:${value}`
                  : label === "Phone"
                    ? `tel:${value}`
                    : "#"
              }
              className="mt-3 inline-block text-sm text-brand-primary underline-offset-4 hover:underline"
            >
              {value}
            </a>
          </div>
        ))}
      </div>

      <div className="border-t border-border-subtle/70 px-6 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto text-center flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-md font-semibold">
              Get Exclusive Updates
            </h3>
            <p className="mt-2 text-sm text-text-muted">
              Sign up for our newsletter to receive the latest news.
            </p>
          </div>
          <form className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor="footer-newsletter-email">
              Enter your email
            </label>
            <input
              id="footer-newsletter-email"
              name="footer-email"
              type="email"
              placeholder="Enter your email"
              required
              className="h-10 min-w-0 flex-1 border border-border-strong bg-white px-3 text-xs text-text-main outline-none placeholder:text-text-muted focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
            />
            <button
              type="submit"
              className="h-10 shrink-0 bg-brand-primary px-4 text-sm font-medium text-white transition-colors hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
            >
              Subscribe
            </button>
          </form>
        </div>
        <p className="mx-auto mt-3 max-w-7xl text-right text-[10px] text-text-muted">
          By subscribing, you agree to our Privacy Policy
        </p>
      </div>
    </section>
  );
}
