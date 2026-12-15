import { OFFICIAL_LOGO_PATHS } from '../../data/brandLogoVectors';

interface SmartBrandMarkProps {
  readonly variant?: 'horizontal' | 'stacked';
  readonly tone?: 'dark' | 'light';
  readonly className?: string;
}

export function SmartBrandMark({
  variant = 'horizontal',
  tone = 'dark',
  className = '',
}: SmartBrandMarkProps) {
  const isLight = tone === 'light';
  const inkColor = isLight ? '#1D1D1B' : '#FFFFFF';
  const bulbLineStroke = isLight ? 'none' : 'rgba(255,255,255,0.55)';

  if (variant === 'stacked') {
    return (
      <svg
        viewBox="12 16 256 204"
        fill="none"
        className={className || 'h-28 w-auto select-none'}
        aria-label="SMART OPTICAL"
      >
        {/* Lámpara original: base blanca + relleno amarillo #FFF200 + trazos orgánicos */}
        <path
          d={OFFICIAL_LOGO_PATHS.bulbWhiteBase}
          fill="#FFFFFF"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbYellowGlow}
          fill="#FFF200"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbContour}
          fill="#18181B"
          stroke={bulbLineStroke}
          strokeWidth={isLight ? 0 : 1.1}
          paintOrder="stroke"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbScrewThreads}
          fill="#18181B"
          stroke={bulbLineStroke}
          strokeWidth={isLight ? 0 : 1}
          paintOrder="stroke"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbFilamentLeft}
          fill="#18181B"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbFilamentRight}
          fill="#18181B"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbRays}
          fill={inkColor}
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbBottomLine}
          fill={inkColor}
          fillRule="evenodd"
        />

        {/* Logotipo original 'smartoptical' */}
        <path d={OFFICIAL_LOGO_PATHS.wordSmart} fill="#FFF200" />
        <path d={OFFICIAL_LOGO_PATHS.wordOptical} fill={inkColor} />
      </svg>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Isotipo original de la lámpara */}
      <svg
        viewBox="106 16 92 133"
        fill="none"
        className="h-8 sm:h-9 w-auto shrink-0"
        aria-hidden="true"
      >
        <path
          d={OFFICIAL_LOGO_PATHS.bulbWhiteBase}
          fill="#FFFFFF"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbYellowGlow}
          fill="#FFF200"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbContour}
          fill="#18181B"
          stroke={bulbLineStroke}
          strokeWidth={isLight ? 0 : 1.4}
          paintOrder="stroke"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbScrewThreads}
          fill="#18181B"
          stroke={bulbLineStroke}
          strokeWidth={isLight ? 0 : 1.2}
          paintOrder="stroke"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbFilamentLeft}
          fill="#18181B"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbFilamentRight}
          fill="#18181B"
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbRays}
          fill={inkColor}
          fillRule="evenodd"
        />
        <path
          d={OFFICIAL_LOGO_PATHS.bulbBottomLine}
          fill={inkColor}
          fillRule="evenodd"
        />
      </svg>

      {/* Logotipo original 'smartoptical' */}
      <svg
        viewBox="14 156 252 62"
        fill="none"
        className="h-[20px] sm:h-[23px] w-auto shrink-0 translate-y-[1px]"
        aria-hidden="true"
      >
        <path d={OFFICIAL_LOGO_PATHS.wordSmart} fill="#FFF200" />
        <path d={OFFICIAL_LOGO_PATHS.wordOptical} fill={inkColor} />
      </svg>
    </span>
  );
}
