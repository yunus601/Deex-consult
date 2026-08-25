"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What services do you offer?",
    value: "item-1",
    answer:
      "We offer a range of services including career assessment, resume writing, interview preparation, job search strategies, career coaching, and skill development workshops.",
  },
  {
    question: "How can I contact you?",
    value: "item-2",
    answer:
      "You can contact us by filling out the contact form on our website or by using the contact information provided.",
  },
  {
    question: "Do you offer career coaching?",
    value: "item-3",
    answer:
      "Yes, we offer career coaching services to help individuals navigate their career paths and achieve their professional goals.",
  },
  {
    question: "What resources do you provide?",
    value: "item-4",
    answer:
      "We provide a variety of resources including eBooks, worksheets, templates, and external tools to support career development.",
  },
  {
    question: "How can I access your resources?",
    value: "item-5",
    answer:
      "Our resources are available for download on our website. Simply visit the Resources section to access them.",
  },
];

export default function AppsAccordion() {
  return (
    <Accordion className="w-full">
      {faqs.map((faq) => (
        <AccordionItem key={faq.value} value={faq.value}>
          <AccordionTrigger className="text-text-main text-base sm:text-lg lg:text-xl">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent>
            <p className="text-text-main">{faq.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
