const partners = [
  "MIT CSAIL",
  "Stanford HAI",
  "CMU CyLab",
  "Oxford Internet Institute",
  "ETH Zurich",
  "Georgia Tech",
  "UC Berkeley",
  "DARPA",
];

export default function PartnersSection() {
  return (
    <section className="py-16 px-4 border-t border-b border-border">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm text-muted text-center mb-8 uppercase tracking-wider">
          Trusted by leading research institutions
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {partners.map((partner) => (
            <div
              key={partner}
              className="text-muted/50 hover:text-muted transition-colors text-sm font-medium px-4 py-2"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
