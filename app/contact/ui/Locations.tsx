import GhanaMapClient from "./GhanaMapClient";

const locations = [
  { name: "Ghana", detail: "Ghana", zoom: 6 },
  {
    name: "Ghana",
    detail: "Ghana",
    zoom: 7,
  },
];

export default function Locations() {
  return (
    <section className="bg-canvas px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="text-center">
          <h2 className="font-heading text-4xl font-bold text-text-main sm:text-5xl">
            Locations
          </h2>
          <p className="mt-4 text-sm text-text-main sm:text-base">
            Find a location near you for career counseling services
          </p>
        </header>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {locations.map((location, index) => (
            <article key={`${location.name}-${index}`} className="text-center">
              <div className="relative aspect-[613/390] overflow-hidden rounded-[4px] border-4 border-white">
                <GhanaMapClient
                  label={`${location.name} office`}
                  zoom={location.zoom}
                />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-text-main">
                {location.name}
              </h3>
              <p className="mt-2 text-sm text-text-main">{location.detail}</p>
              <a
                href="#contact"
                className="mt-4 inline-block text-sm text-text-main underline underline-offset-4 hover:text-brand-primary"
              >
                Get Directions
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
