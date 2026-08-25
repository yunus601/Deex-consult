import { Button } from "@/components/ui/button";

export default function ContactForm() {
  return (
    <form className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-bold text-text-main">
        First name
        <input
          name="firstName"
          required
          className="mt-2 h-12 w-full rounded-[4px] border border-[#9095a1] bg-white px-4 font-normal outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
        />
      </label>
      <label className="text-sm font-bold text-text-main">
        Last name
        <input
          name="lastName"
          required
          className="mt-2 h-12 w-full rounded-[4px] border border-[#9095a1] bg-white px-4 font-normal outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
        />
      </label>
      <label className="text-sm font-bold text-text-main">
        Email
        <input
          name="email"
          type="email"
          required
          className="mt-2 h-12 w-full rounded-[4px] border border-[#9095a1] bg-white px-4 font-normal outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
        />
      </label>
      <label className="text-sm font-bold text-text-main">
        Phone number
        <input
          name="phone"
          type="tel"
          className="mt-2 h-12 w-full rounded-[4px] border border-[#9095a1] bg-white px-4 font-normal outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
        />
      </label>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-bold text-text-main">
          Which best describes you?
        </legend>
        <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          <label className="flex items-center gap-2">
            <input type="radio" name="topic" value="first" /> First choice
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="topic" value="second" /> Second choice
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="topic" value="third" /> Third choice
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="topic" value="fourth" /> Fourth choice
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="topic" value="fifth" /> Fifth choice
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="topic" value="other" /> Other
          </label>
        </div>
      </fieldset>
      <label className="sm:col-span-2 text-sm font-bold text-text-main">
        Message
        <textarea
          name="message"
          required
          placeholder="Type your message."
          className="mt-2 h-40 w-full resize-none rounded-[4px] border border-[#9095a1] bg-white p-4 font-normal outline-none placeholder:text-[#565d6d] focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
        />
      </label>
      <label className="sm:col-span-2 flex items-center gap-2 text-xs text-text-main">
        <input
          type="checkbox"
          name="terms"
          required
          className="accent-brand-secondary"
        />{" "}
        I accept the Terms
      </label>
      <Button
        type="submit"
        className="h-14 w-fit rounded-[4px] bg-brand-primary px-7 text-white hover:bg-brand-primary-hover"
      >
        Submit
      </Button>
    </form>
  );
}
