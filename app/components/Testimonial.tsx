"use client";
import { Star } from "lucide-react";
import gsap from "gsap";
import React from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Our career counseling services helped me find my dream job.",
    name: "John Doe",
    role: "Marketing Manager, ABC Company",
    initials: "JD",
  },
  {
    quote: "I highly recommend their career coaching program.",
    name: "Jane Smith",
    role: "Software Engineer, XYZ Inc.",
    initials: "JS",
  },
  {
    quote: "Their resume writing service helped me land multiple job offers.",
    name: "David Johnson",
    role: "Sales Representative, 123 Corp",
    initials: "DJ",
  },
];

export default function Testimonial() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        duration: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".heading > *", { y: 50, opacity: 0, stagger: 0.15 })
        .from(
          ".testimonial-cards > *",
          {
            y: 50,
            opacity: 0,
            stagger: 0.2,
          },
          "<0.15",
        )
        .from(
          ".testimonial-stars > *",
          {
            scale: 0,
            opacity: 0,
            stagger: 0.08,
            ease: "back.out(2)",
          },
          "<0.2",
        );
    },
    { scope: containerRef },
  );
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-canvas"
      ref={containerRef}
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="max-w-2xl heading">
          <h2
            id="testimonials-heading"
            className="font-heading text-3xl title font-bold tracking-tight text-text-main sm:text-4xl"
          >
            Happy Clients
          </h2>
          <p className="mt-4 text-base leading-relaxed subtitle text-text-muted sm:text-lg">
            Read what our clients have to say about us.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 testimonial-cards">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="flex min-h-72 flex-col rounded-card border border-border-subtle bg-surface p-7 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
            >
              <div
                className="flex gap-1 testimonial-stars"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className="size-4 fill-rating-star text-rating-star"
                  />
                ))}
              </div>

              <blockquote className="mt-7 text-lg leading-relaxed font-semibold text-text-main">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <footer className="mt-auto flex items-center gap-3 pt-8">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-accent font-heading text-sm font-bold text-brand-primary"
                >
                  {testimonial.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-text-main">
                    {testimonial.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
                    {testimonial.role}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
