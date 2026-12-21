import { motion } from 'framer-motion';

interface SectionHeaderProps {
  id?: string;
  index: string;
  eyebrow: string;
  headline: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  id,
  index,
  eyebrow,
  headline,
  highlight,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  const renderHeadline = () => {
    if (!highlight || !headline.includes(highlight)) {
      return headline;
    }
    const [before, after] = headline.split(highlight);
    return (
      <>
        {before}
        <span className="text-[#3978FF]">{highlight}</span>
        {after}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <p className="font-mono text-xs tracking-[0.14em] text-[#55D6E8] tabular-nums">
        <span>{index}</span>
        <span className="mx-2 text-white/25" aria-hidden="true">
          /
        </span>
        <span className="uppercase text-[#929CAB]">{eyebrow}</span>
      </p>
      <h2
        id={id}
        className="mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F5F7FA]"
      >
        {renderHeadline()}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] leading-[1.7] text-[#929CAB] sm:text-base ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
