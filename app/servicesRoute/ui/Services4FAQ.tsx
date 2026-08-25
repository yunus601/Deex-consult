"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does it work?",
    answer:
      "Our career counseling services involve a thorough assessment of your skills and goals, followed by personalized guidance and support to help you achieve career success.",
  },
  {
    question: "What are the fees?",
    answer:
      "Our fees vary depending on the specific services you require. Please contact us for a personalized quote.",
  },
  {
    question: "How long does it take?",
    answer:
      "The duration of our career counseling services depends on your individual needs and goals. We work at your pace to ensure the best possible outcomes.",
  },
  {
    question: "Do you offer remote sessions?",
    answer:
      "Yes, we offer remote career counseling sessions via video conferencing platforms. This allows us to provide our services to clients worldwide.",
  },
  {
    question: "What are your qualifications?",
    answer:
      "Our team of career counselors are highly qualified professionals with extensive experience in the field of career development. They hold relevant certifications and degrees.",
  },
  {
    question: "How can I schedule a session?",
    answer:
      "To schedule a career counseling session please contact our team via phone or email. We will be happy to assist you.",
  },
  {
    question: "Can you help with job search?",
    answer:
      "Yes, our counseling services include job search strategies and support to help you find the right opportunities.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "Our career counselors have experience working with individuals from various industries, including but not limited to technology, finance, healthcare, and marketing.",
  },
  {
    question: "How can I improve my resume?",
    answer:
      "Our resume writing services can help you create a professional and impactful resume that highlights your skills and achievements.",
  },
  {
    question: "Do you offer career coaching?",
    answer:
      "Yes, we offer career coaching services to provide ongoing support and guidance throughout your career development journey.",
  },
];

function FAQItem({
  question,
  answer,
  value,
}: {
  question: string;
  answer: string;
  value: string;
}) {
  return (
    <AccordionItem value={value} className="border-b-0">
      <AccordionTrigger className="py-0 text-sm font-normal leading-[26px] text-black hover:no-underline">
        {question}
      </AccordionTrigger>
      <AccordionContent className="pt-3 text-sm leading-6 text-[#474747]">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}

export default function Services4FAQ() {
  const leftColumn = faqs.slice(0, 5);
  const rightColumn = faqs.slice(5);

  return (
    <section className="w-full bg-canvas shadow-[0_3px_6px_rgba(18,15,40,0.12)]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <header className="text-center">
          <h2 className="font-heading text-4xl font-bold leading-tight text-text-main sm:text-[42px]">
            FAQs
          </h2>
          <p className="mt-4 text-sm text-[#474747] sm:text-base">
            Find answers to frequently asked questions about our services.
          </p>
        </header>

        <div className="mx-auto mt-16 grid max-w-[1280px] grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-14 lg:mt-20 lg:gap-x-16">
          <div className="flex flex-col gap-8">
            <Accordion className="gap-8">
              {leftColumn.map((faq, index) => (
                <FAQItem key={faq.question} {...faq} value={`left-${index}`} />
              ))}
            </Accordion>
          </div>
          <div className="flex flex-col gap-8">
            <Accordion className="gap-8">
              {rightColumn.map((faq, index) => (
                <FAQItem key={faq.question} {...faq} value={`right-${index}`} />
              ))}
            </Accordion>
          </div>
        </div>

        <div className="mt-20 text-center sm:mt-24">
          <h3 className="font-heading text-2xl font-bold text-text-main sm:text-3xl">
            Still have questions?
          </h3>
          <p className="mt-3 text-sm text-[#2d2d2d] sm:text-base">
            Contact us for more information.
          </p>
          <Link href="/contact" className="mt-5 inline-block">
            <Button
              size="lg"
              className="h-[60px] min-w-[115px] rounded-[4px] border border-black bg-brand-primary px-5 text-base font-normal text-white hover:bg-brand-primary-hover"
            >
              Contact
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
