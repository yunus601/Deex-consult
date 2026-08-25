import Image from "next/image";
import Link from "next/link";

interface ResourceCardProps {
  title: string;
  description: string;
  image: string;
  category?: string;
  large?: boolean;
}

export default function ResourceCard({
  title,
  description,
  image,
  category = "Career",
  large = false,
}: ResourceCardProps) {
  return (
    <article className={large ? "md:col-span-2" : ""}>
      <div
        className={`relative overflow-hidden rounded-[4px] border-4 border-white shadow-[10px_10px_8px_rgba(23,26,31,0.18)] ${large ? "aspect-[626/422]" : "aspect-[410/277]"}`}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes={
            large
              ? "(min-width: 768px) 62vw, 100vw"
              : "(min-width: 768px) 31vw, 100vw"
          }
          className="object-cover"
        />
      </div>
      <div className="mt-5 flex items-center gap-2 text-xs text-[#565d6d]">
        <span className="rounded-[3px] border border-text-main bg-brand-accent px-2 py-1 text-text-main">
          {category}
        </span>
        <span>5 min read</span>
      </div>
      <h3 className="mt-3 font-heading text-xl font-bold leading-tight text-text-main sm:text-2xl">
        {title}
      </h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-[#565d6d]">
        {description}
      </p>
      <Link
        href="#resource"
        className="mt-4 inline-flex text-sm text-text-main underline underline-offset-4 hover:text-brand-primary"
      >
        Read more{" "}
        <span aria-hidden="true" className="ml-2">
          -&gt;
        </span>
      </Link>
    </article>
  );
}
