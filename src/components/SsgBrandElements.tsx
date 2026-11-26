import React from 'react';

interface SsgLogoProps {
  /**
   * Official SSG Logo variants per SSG Logo Guideline Pages 7–9 & 14:
   * - 'negative': White SSG (#FFFFFF) + Cyan triangle (#00FFFF) for dark backgrounds (#0e1d2a / #14233a)
   * - 'standard': Black SSG (#000000) + Cyan triangle (#00FFFF) for white/light backgrounds
   * - 'solid-black': All-black single-color variant
   * - 'solid-cyan': All-cyan single-color variant (#00FFFF)
   * - 'greyscale': Black SSG + Grey triangle (#9CA3AF)
   */
  variant?: 'negative' | 'standard' | 'solid-black' | 'solid-cyan' | 'greyscale';
  /** Height in pixels (total logo box aspect ratio ~2.4:1, letterform width = 3X per Page 5 spec) */
  height?: number;
  /** Optional tagline (defaults to false to respect clearspace rule per Guideline Page 6) */
  showTagline?: boolean;
  className?: string;
}

/**
 * Official SSG Vector Logo per SSG Brand Guideline (Pages 1, 4, 5, 6, 7, 14)
 * - Proportions: Wordmark height = X, total logo width = 3X, top-right triangle = 0.4X × 0.33X
 * - Wordmark: Thick rounded geometric 'S', 'S', and stylized 'G' with signature 45° diagonal crossbar cut
 * - Logomark: Top-right right-angled triangle in #00FFFF Cyan (Digital)
 */
export const SsgLogo: React.FC<SsgLogoProps> = ({
  variant = 'negative',
  height = 34,
  showTagline = false,
  className = '',
}) => {
  const textColor =
    variant === 'negative'
      ? '#FFFFFF'
      : variant === 'solid-cyan'
        ? '#00FFFF'
        : '#000000';

  const triangleColor =
    variant === 'solid-black'
      ? '#000000'
      : variant === 'greyscale'
        ? '#9CA3AF'
        : '#00FFFF';

  const computedWidth = Math.round((height * 1250) / 522);

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <svg
        width={computedWidth}
        height={height}
        viewBox="0 0 1250 522"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="geometricPrecision"
        aria-label="SSG Logo"
        className="shrink-0 block"
      >
        {/* First 'S' — Exact vector contour from official SSG Brand Guideline PDF (1250x522 master) */}
        <path
          d="M321.5 167.5L262.5 220.8C231.6 198.5 196.6 176.1 156.5 183.1C138.6 186.2 116.0 195.6 114.0 216.5C113.6 220.0 113.9 223.4 114.6 226.8C115.4 230.8 117.2 234.6 119.7 237.8C124.9 244.6 133.3 248.2 140.8 251.7C158.7 259.9 177.6 265.6 196.4 271.2C217.2 277.4 239.3 282.5 259.2 291.3C286.5 303.3 310.8 322.3 323.9 349.6C327.2 356.4 329.8 363.8 331.4 371.2C333.6 381.8 334.6 392.7 333.8 403.5C333.2 412.8 331.2 422.0 328.3 430.8C312.6 479.5 266.1 508.6 217.6 517.2C193.3 521.5 168.2 523.2 143.6 519.7C87.5 511.7 29.4 480.3 0.0 430.5L61.5 375.1C87.7 402.8 114.6 432.0 154.7 437.7C164.9 439.1 175.5 439.1 185.8 438.5C207.5 437.1 236.3 428.7 238.1 402.5C240.0 373.1 206.5 362.5 184.0 355.5C178.9 353.9 173.8 352.4 168.6 350.8C116.4 335.2 53.7 323.3 27.9 268.6C24.5 261.4 22.0 253.9 20.5 246.1C17.9 232.7 17.9 219.9 19.9 206.4C21.3 196.4 24.0 186.8 28.1 177.5C31.9 168.7 36.5 160.5 42.2 152.7C75.5 107.8 138.4 94.2 191.3 99.4C241.0 104.3 287.0 132.9 321.5 167.5Z"
          fill={textColor}
        />

        {/* Second 'S' — Identical glyph shifted +347.4 units per official Guideline spacing */}
        <path
          d="M668.9 167.5L609.9 220.8C579.0 198.5 544.0 176.1 503.9 183.1C486.0 186.2 463.4 195.6 461.4 216.5C461.0 220.0 461.3 223.4 462.0 226.8C462.8 230.8 464.6 234.6 467.1 237.8C472.3 244.6 480.7 248.2 488.2 251.7C506.1 259.9 525.0 265.6 543.8 271.2C564.6 277.4 586.7 282.5 606.6 291.3C633.9 303.3 658.2 322.3 671.3 349.6C674.6 356.4 677.2 363.8 678.8 371.2C681.0 381.8 682.0 392.7 681.2 403.5C680.6 412.8 678.6 422.0 675.7 430.8C660.0 479.5 613.5 508.6 565.0 517.2C540.7 521.5 515.6 523.2 491.0 519.7C434.9 511.7 376.8 480.3 347.4 430.5L408.9 375.1C435.1 402.8 462.0 432.0 502.1 437.7C512.3 439.1 522.9 439.1 533.2 438.5C554.9 437.1 583.7 428.7 585.5 402.5C587.4 373.1 553.9 362.5 531.4 355.5C526.3 353.9 521.2 352.4 516.0 350.8C463.8 335.2 401.1 323.3 375.3 268.6C371.9 261.4 369.4 253.9 367.9 246.1C365.3 232.7 365.3 219.9 367.3 206.4C368.7 196.4 371.4 186.8 375.5 177.5C379.3 168.7 383.9 160.5 389.6 152.7C422.9 107.8 485.8 94.2 538.7 99.4C588.4 104.3 634.4 132.9 668.9 167.5Z"
          fill={textColor}
        />

        {/* Stylized 'G' — Exact circular geometry & 45° diagonal bevel crossbar from official Guideline */}
        <path
          d="M1068.3 169.5L1006.5 227.9C997.4 220.9 988.9 212.7 979.5 206.0C961.7 193.4 940.2 185.0 918.5 183.1C904.9 181.9 890.8 182.9 877.6 186.2C816.1 201.4 777.8 263.7 784.1 325.5C789.3 376.0 827.0 419.4 875.6 433.0C920.7 445.6 972.1 433.4 996.2 390.6C1000.9 382.2 1003.4 373.9 1005.1 364.5L883.2 363.5L972.5 282.9L1098.5 282.5C1103.2 346.4 1096.8 415.4 1050.5 464.0C988.6 529.1 884.2 536.5 806.7 495.8C763.3 472.9 728.1 434.3 709.8 388.7C699.5 363.1 693.7 335.2 694.1 307.5C695.4 225.0 748.2 147.5 824.4 115.9C857.5 102.2 894.8 97.3 930.4 100.3C983.2 104.9 1031.6 132.3 1068.3 169.5Z"
          fill={textColor}
        />

        {/* Logomark Triangle — Exact top-right right-angled triangle (0.4X × 0.33X) */}
        <polygon points="1112.5,0.5 1250,0.5 1112.5,130.5" fill={triangleColor} />
      </svg>

      {showTagline && (
        <div className="hidden sm:flex flex-col justify-center pl-3.5 border-l border-[#233858]">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#70CDDD] leading-tight">
            ERP Total Solution
          </span>
          <span className="text-[11px] font-medium text-[#A9B8CC] leading-tight mt-0.5">
            Oracle Partner · Since 2007
          </span>
        </div>
      )}
    </div>
  );
};

/**
 * Small Logomark Triangle (`◤`) used on SSG Business Cards, Folders, and Lists (Guideline Pages 18, 20, 21, 22, 23)
 */
export const SsgTriangleMark: React.FC<{
  color?: string;
  size?: number;
  className?: string;
}> = ({ color = '#00FFFF', size = 10, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <polygon points="0,0 12,0 0,12" fill={color} />
  </svg>
);

/**
 * Auxiliary Graphic 1: Pattern Tam Giác Logomark (Guideline Pages 1, 3, 17, 18, 23)
 * Geometric right-angled triangle grid with one glowing #00FFFF / #70CDDD cyan accent triangle
 */
export const SsgTrianglePattern: React.FC<{
  className?: string;
  accentColor?: string;
}> = ({ className = '', accentColor = '#00FFFF' }) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {/* Row 1 triangles */}
    <polygon points="0,0 60,0 0,60" fill="#14233a" fillOpacity="0.85" />
    <polygon points="60,0 120,0 60,60" fill="#14233a" fillOpacity="0.65" />
    <polygon points="120,0 180,0 120,60" fill="#14233a" fillOpacity="0.35" />
    {/* Row 2 triangles with signature glowing Cyan Logomark triangle in middle */}
    <polygon points="0,60 60,60 0,120" fill="#14233a" fillOpacity="0.55" />
    <polygon points="60,60 120,60 60,120" fill={accentColor} fillOpacity="0.9" />
    <polygon points="120,60 180,60 120,120" fill="#14233a" fillOpacity="0.65" />
  </svg>
);

/**
 * Auxiliary Graphic 2: Ký tự G cách điệu trong Logo (Guideline Pages 3, 11, 13, 16, 17, 18, 20, 21, 24)
 * Large stylized 'G' watermark placed on the right side of dark #0e1d2a hero and page banners
 */
export const SsgStylizedGWatermark: React.FC<{
  className?: string;
}> = ({ className = '' }) => (
  <svg
    viewBox="0 0 320 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {/* Outer C-arc and inward triangular crossbar of SSG's stylized 'G' */}
    <path
      d="M172 20C86 20 22 83 22 160C22 238 86 300 172 300C234 300 282 266 298 206H240C226 236 202 250 172 250C116 250 76 212 76 160C76 108 116 70 172 70C204 70 230 84 246 110L290 72C264 38 222 20 172 20Z"
      fill="#14233a"
      fillOpacity="0.7"
    />
    {/* Detached triangular crossbar of the Stylized G per Page 3 & Page 17 */}
    <polygon
      points="210,148 298,148 298,192 162,192"
      fill="#14233a"
      fillOpacity="0.7"
    />
  </svg>
);
