import Image from "next/image";

export default function ResourcesNewsletter() {
  return (
    <section className="bg-[#9bd7f1] px-6 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="font-heading text-4xl font-bold leading-tight text-text-main sm:text-[46px]">
            Subscribe to our
            <br />
            Newsletter
          </h2>
          <p className="mt-5 text-base text-black">
            Stay updated with new resources and career tips
          </p>
          <form className="mt-10 flex max-w-[490px] flex-col gap-3 sm:flex-row">
            <label htmlFor="resources-email" className="sr-only">
              Your email
            </label>
            <input
              id="resources-email"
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
        <div className="relative mx-auto aspect-[610/342] w-full max-w-[610px] overflow-hidden rounded-bl-[6px] rounded-br-[121px] rounded-t-[6px] mix-blend-multiply">
          <Image
            src="/resource-newsletter.png"
            alt="Newsletter illustration"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
