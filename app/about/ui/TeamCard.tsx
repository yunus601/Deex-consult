import Image from "next/image";

interface TeamCardProps {
  name: string;
  role?: string;
  description?: string;
  image: string;
  hiring?: boolean;
}

export default function TeamCard({
  name,
  role,
  description,
  image,
  hiring = false,
}: TeamCardProps) {
  return (
    <article className="text-center">
      <div className="relative aspect-square overflow-hidden rounded-[4px] border-4 border-white shadow-[10px_10px_8px_rgba(0,0,0,0.2)]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <h3
        className={`mt-4 font-heading text-lg font-bold ${hiring ? "text-[#6c2c3a]" : "text-text-main"}`}
      >
        {name}
      </h3>
      {role && <p className="mt-1 text-sm text-brand-primary">{role}</p>}
      {description && (
        <p className="mx-auto mt-3 max-w-[290px] text-sm leading-5 text-text-main">
          {description}
        </p>
      )}
      {hiring && (
        <a
          href="/contact"
          className="mt-4 inline-block text-sm text-brand-primary underline-offset-4 hover:underline"
        >
          Open positions
        </a>
      )}
    </article>
  );
}
