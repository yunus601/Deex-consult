import Image from "next/image";

const serviceDetails = [
  {
    title: "Expert Career Coaching Sessions",
    description:
      "Our career coaching sessions provide personalized guidance and support to help you navigate your career path. Our experienced coaches will work with you to identify your goals, develop strategies, and overcome challenges.",
  },
  {
    title: "Resume Writing Services",
    description:
      "Our professional resume writing services will help you create a compelling resume that highlights your skills, experience, and achievements. Stand out from the competition and increase your chances of landing your dream job.",
  },
  {
    title: "Interview Preparation",
    description:
      "Prepare for your job interviews with our comprehensive interview preparation services. Our experts will provide you with valuable insights, practice sessions, and tips to boost your confidence and improve your performance.",
  },
];

export default function Services5() {
  return (
    <section className="w-full bg-canvas">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,607px)_minmax(0,1fr)] lg:gap-14 lg:px-12 lg:py-24">
        <div className="relative mx-auto aspect-square w-full max-w-[607px] overflow-hidden rounded-[4px] border-4 border-white shadow-[10px_10px_9px_rgba(0,0,0,0.25)] lg:mx-0">
          <Image
            src="/services5-resume.png"
            alt="Resume displayed on a clipboard during a career review"
            fill
            sizes="(min-width: 1024px) 607px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-10 sm:gap-12 lg:gap-14">
          {serviceDetails.map((service) => (
            <article key={service.title}>
              <h2 className="font-heading text-2xl font-bold leading-tight text-text-main sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-[1.55] text-[#9095a1] sm:text-base">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
