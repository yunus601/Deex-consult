import { Button } from "@/components/ui/button";
import React from "react";

export default function HeroS() {
  return (
    <section className="w-full">
      <div className="wrapper mx-auto flex max-w-7xl flex-col items-center justify-center gap-8 px-6 py-12 sm:px-8 lg:px-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mx-auto max-w-xl leading-tight text-text-main">
          Comprehensive Career Assessment Service for individuals
        </h1>
        <p className="text-base sm:text-lg text-center text-muted-foreground max-w-xl leading-relaxed">
          Our Career Assessment service provides individuals with a detailed
          analysis of their skills, interests, and goals, helping them make
          informed decisions about their career path.
        </p>

        {/* 3 Columns Grid aligned horizontally */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 w-full items-start justify-center pt-4">
          <div className="flex flex-col items-center text-center space-y-3 px-2">
            <h3 className="text-lg sm:text-xl font-bold text-text-main min-h-[56px] flex items-center justify-center">
              Why Choose Our Career Assessment Service
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Accurate and personalized assessment tailored to your unique
              strengths and aspirations.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3 px-2">
            <h3 className="text-lg sm:text-xl font-bold text-text-main min-h-[56px] flex items-center justify-center">
              Expert Guidance and Actionable Insights
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Our experienced career counselors provide valuable guidance and
              actionable insights to help you make the right career choices and
              achieve your professional goals.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3 px-2">
            <h3 className="text-lg sm:text-xl font-bold text-text-main min-h-[56px] flex items-center justify-center">
              Unlock Your Full Potential
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Discover new career paths and opportunities that align with your
              skills, interests, and aspirations.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4 pt-4">
          <Button
            className="rounded-none bg-brand-accent text-text-main hover:bg-brand-accent-light px-6 py-2.5"
            size="lg"
          >
            Learn More
          </Button>
          <Button
            className="rounded-none bg-black text-white hover:bg-neutral-800 px-6 py-2.5"
            size="lg"
          >
            Sign up
          </Button>
        </div>
      </div>
    </section>
  );
}
