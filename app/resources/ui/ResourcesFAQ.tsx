"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  [
    "How do I access the resources?",
    "To access our resources, navigate to the Resources section and choose the category that interests you. From there, you can download or view the available resources.",
  ],
  [
    "Can I request specific resources?",
    "Certainly. If there are specific resources you would like to see, please let us know through the contact form.",
  ],
  [
    "Are the resources free?",
    "Yes, all our resources are free to access and use. We believe in providing comprehensive career development support without cost barriers.",
  ],
  [
    "Is my information secure?",
    "Yes, we take data security seriously. We have implemented measures to safeguard your information from unauthorized access or use.",
  ],
  [
    "How often are resources updated?",
    "We regularly update our resources to keep them relevant and aligned with the latest industry trends and best practices. New additions arrive monthly.",
  ],
  [
    "How can I unsubscribe?",
    "You can unsubscribe by clicking the Unsubscribe link at the bottom of our email or by contacting us through the website.",
  ],
  [
    "Can I share the resources?",
    "Absolutely. We encourage you to share our resources with anyone who can benefit from them.",
  ],
  [
    "Can I contribute as a guest writer?",
    "We welcome guest contributions. If you have valuable insights or experiences to share, reach out with your ideas.",
  ],
  [
    "How can I provide feedback?",
    "We value your feedback. Please reach out through the contact form with your suggestions, comments, or questions.",
  ],
  [
    "How can I advertise with you?",
    "Please contact our marketing team through the website. We offer advertising options to suit your needs.",
  ],
];

export default function ResourcesFAQ() {
  return (
    <section className="bg-canvas px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-xl text-center">
          <h2 className="font-heading text-4xl font-bold text-text-main sm:text-[43px]">
            FAQs
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#393939] sm:text-base">
            Find answers to frequently asked questions about our resources, how
            to use them, and access related queries.
          </p>
        </header>
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-x-16">
          {[faqs.slice(0, 5), faqs.slice(5)].map((column, columnIndex) => (
            <Accordion key={columnIndex} className="gap-7">
              {column.map(([question, answer], index) => (
                <AccordionItem
                  key={question}
                  value={`${columnIndex}-${index}`}
                  className="border-b-0"
                >
                  <AccordionTrigger className="py-0 text-left text-sm font-normal leading-6 text-black hover:no-underline">
                    {question}
                  </AccordionTrigger>
                  <AccordionContent className="pt-3 text-sm leading-[22px] text-[#474747]">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
        <div className="mt-20 text-center">
          <h3 className="font-heading text-2xl font-bold text-text-main sm:text-3xl">
            Still have questions?
          </h3>
          <p className="mt-3 text-sm text-[#393939] sm:text-base">
            Feel free to reach out to us for any further inquiries.
          </p>
          <a
            href="/contact"
            className="mt-6 inline-flex h-[61px] items-center rounded-[4px] border border-black bg-brand-primary px-7 text-base text-white hover:bg-brand-primary-hover"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
