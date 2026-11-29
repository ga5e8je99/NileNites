import React from 'react';

export interface SectionWaveProps {
  /**
   * Position of the wave relative to the section
   * 'bottom' places it at the bottom edge, transitioning into the next section
   * 'top' places it at the top edge, transitioning from the previous section
   */
  position?: 'top' | 'bottom';
  /**
   * Visual curve variant of the wave
   */
  variant?: 'smooth' | 'crest' | 'layered' | 'deep';
  /**
   * Tailwind text color class for the primary wave fill (e.g., 'text-slate-50', 'text-slate-900', 'text-white')
   */
  color?: string;
  /**
   * Optional accent color for layered variant
   */
  accentColor?: string;
  /**
   * Height class (default: h-12 sm:h-20 lg:h-28)
   */
  height?: string;
  /**
   * Invert horizontally for asymmetrical variation
   */
  flipX?: boolean;
  /**
   * Extra classes for the container
   */
  className?: string;
}

export default function SectionWave({
  position = 'bottom',
  variant = 'smooth',
  color = 'text-slate-50',
  accentColor = 'text-amber-500/10',
  height = 'h-12 sm:h-20 lg:h-28',
  flipX = false,
  className = '',
}: SectionWaveProps) {
  const isTop = position === 'top';

  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none z-20 ${
        isTop ? 'rotate-180 -translate-y-[1px]' : 'translate-y-[1px]'
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`w-full ${height} block ${flipX ? '-scale-x-100' : ''}`}
      >
        {variant === 'smooth' && (
          <>
            {/* Background subtle accent wave */}
            <path
              d="M0,96L48,112C96,128,192,160,288,154.7C384,149,480,107,576,90.7C672,75,768,85,864,112C960,139,1056,181,1152,181.3C1248,181,1344,139,1392,117.3L1440,96L1440,240L1392,240C1344,240,1248,240,1152,240C1056,240,960,240,864,240C768,240,672,240,576,240C480,240,384,240,288,240C192,240,96,240,48,240L0,240Z"
              className={accentColor}
              fill="currentColor"
            />
            {/* Primary wave */}
            <path
              d="M0,160L48,144C96,128,192,96,288,96C384,96,480,128,576,149.3C672,171,768,181,864,165.3C960,149,1056,107,1152,90.7C1248,75,1344,85,1392,90.7L1440,96L1440,240L1392,240C1344,240,1248,240,1152,240C1056,240,960,240,864,240C768,240,672,240,576,240C480,240,384,240,288,240C192,240,96,240,48,240L0,240Z"
              className={color}
              fill="currentColor"
            />
          </>
        )}

        {variant === 'crest' && (
          <>
            {/* Secondary wave shadow */}
            <path
              d="M0,64L60,85.3C120,107,240,149,360,154.7C480,160,600,128,720,106.7C840,85,960,75,1080,90.7C1200,107,1320,149,1380,170.7L1440,192L1440,240L1380,240C1320,240,1200,240,1080,240C960,240,840,240,720,240C600,240,480,240,360,240C240,240,120,240,60,240L0,240Z"
              className={accentColor}
              fill="currentColor"
            />
            {/* Primary crest wave */}
            <path
              d="M0,128L48,138.7C96,149,192,171,288,160C384,149,480,107,576,96C672,85,768,107,864,128C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,240L1392,240C1344,240,1248,240,1152,240C1056,240,960,240,864,240C768,240,672,240,576,240C480,240,384,240,288,240C192,240,96,240,48,240L0,240Z"
              className={color}
              fill="currentColor"
            />
          </>
        )}

        {variant === 'layered' && (
          <>
            {/* First soft background layer */}
            <path
              d="M0,64L48,80C96,96,192,128,288,144C384,160,480,160,576,144C672,128,768,96,864,96C960,96,1056,128,1152,138.7C1248,149,1344,139,1392,133.3L1440,128L1440,240L1392,240C1344,240,1248,240,1152,240C1056,240,960,240,864,240C768,240,672,240,576,240C480,240,384,240,288,240C192,240,96,240,48,240L0,240Z"
              className={accentColor}
              fill="currentColor"
            />
            {/* Second mid-level layer */}
            <path
              d="M0,128L60,138.7C120,149,240,171,360,160C480,149,600,107,720,101.3C840,96,960,128,1080,138.7C1200,149,1320,139,1380,133.3L1440,128L1440,240L1380,240C1320,240,1200,240,1080,240C960,240,840,240,720,240C600,240,480,240,360,240C240,240,120,240,60,240L0,240Z"
              className={color}
              fill="currentColor"
              fillOpacity="0.4"
            />
            {/* Front solid layer */}
            <path
              d="M0,192L48,181.3C96,171,192,149,288,149.3C384,149,480,171,576,181.3C672,192,768,192,864,181.3C960,171,1056,149,1152,144C1248,139,1344,149,1392,154.7L1440,160L1440,240L1392,240C1344,240,1248,240,1152,240C1056,240,960,240,864,240C768,240,672,240,576,240C480,240,384,240,288,240C192,240,96,240,48,240L0,240Z"
              className={color}
              fill="currentColor"
            />
          </>
        )}

        {variant === 'deep' && (
          <>
            {/* Deep wave curve (inspired by legacy index.html) */}
            <path
              d="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,128C672,107,768,85,864,85.3C960,85,1056,107,1152,122.7C1248,139,1344,149,1392,154.7L1440,160L1440,240L1392,240C1344,240,1248,240,1152,240C1056,240,960,240,864,240C768,240,672,240,576,240C480,240,384,240,288,240C192,240,96,240,48,240L0,240Z"
              className={accentColor}
              fill="currentColor"
            />
            <path
              d="M0,160L48,154.7C96,149,192,139,288,117.3C384,96,480,64,576,69.3C672,75,768,117,864,138.7C960,160,1056,160,1152,149.3C1248,139,1344,117,1392,106.7L1440,96L1440,240L1392,240C1344,240,1248,240,1152,240C1056,240,960,240,864,240C768,240,672,240,576,240C480,240,384,240,288,240C192,240,96,240,48,240L0,240Z"
              className={color}
              fill="currentColor"
            />
          </>
        )}
      </svg>
    </div>
  );
}
