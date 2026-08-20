/**
 * SectionHeading
 * ---------------------------------------------------------------------------
 * The ceremonial heading used at the top of every section: gold flourishes,
 * the title, a lotus divider and an optional subtitle.
 */
import { GoldDivider } from './Ornaments';
import Reveal from './Reveal';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  /** 'dark' for burgundy sections, 'light' for ivory ones. */
  tone?: 'light' | 'dark';
  /** Tighter bottom margin on phones only, for a section that must fit one viewport there. */
  compact?: boolean;
  id?: string;
}

export default function SectionHeading({ title, subtitle, tone = 'light', compact = false, id }: SectionHeadingProps) {
  const isDark = tone === 'dark';

  return (
    <Reveal className={`text-center ${compact ? 'mb-2.5 sm:mb-10 md:mb-14' : 'mb-10 md:mb-14'}`}>
      <h2
        id={id}
        className={`heading-sacred text-2xl sm:text-3xl md:text-[2.6rem] ${
          isDark ? 'text-gold-leaf' : 'text-burgundy'
        }`}
      >
        <span className={isDark ? '' : 'text-gold'} aria-hidden="true">
          ✦{' '}
        </span>
        {title}
        <span className={isDark ? '' : 'text-gold'} aria-hidden="true">
          {' '}
          ✦
        </span>
      </h2>

      <GoldDivider className="mt-5" tone={isDark ? 'pale' : 'gold'} />

      {subtitle && (
        <p
          className={`mx-auto mt-5 max-w-2xl font-serif text-lg leading-relaxed sm:text-xl ${
            isDark ? 'text-gold-pale/85' : 'text-ink-soft'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
