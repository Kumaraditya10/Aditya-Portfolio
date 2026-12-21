const MARQUEE_ITEMS = [
  'Java Full Stack',
  'Spring Boot',
  'React.js',
  'Microservices',
  'Kafka',
  'PostgreSQL',
  'Redis',
  'Kubernetes',
  'Spring AI',
  'RAG & LLMs',
];

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core engineering disciplines"
      className="marquee-wrapper overflow-hidden border-b border-white/10 bg-[#0B1220] py-5"
    >
      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center">
            <span className="whitespace-nowrap px-7 font-display text-sm font-medium tracking-[0.06em] uppercase text-[#F5F7FA]/80 sm:px-9 sm:text-[15px]">
              {item}
            </span>
            <span className="text-[#3978FF]" aria-hidden="true">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
