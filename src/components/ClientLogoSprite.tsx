import React, { useEffect, useRef } from 'react';

export interface ClientLogoInfo {
  name: string;
  row: number; // 0 to 4
  col: number; // 0 to 8
  category: 'banking' | 'manufacturing' | 'fmcg-retail' | 'energy-logistics-edu';
  featuredOnHome?: boolean;
}

// Exact pixel centers detected from /assets/aistudio/image_1e1e0143.png (1517 x 866)
const IMAGE_WIDTH = 1517;
const IMAGE_HEIGHT = 866;
const CELL_WIDTH = 148;
const CELL_HEIGHT = 110;

const ROW_CENTERS = [204, 346, 488, 628, 773];
const COL_CENTERS = [152, 300, 449, 597, 744, 897, 1048, 1197, 1346];

export const CLIENT_LOGO_CATALOG: ClientLogoInfo[] = [
  // Row 0
  { name: 'PVOIL', row: 0, col: 0, category: 'energy-logistics-edu', featuredOnHome: true },
  { name: 'PepsiCo', row: 0, col: 1, category: 'fmcg-retail' },
  { name: 'MinhPhu Steel Pipe', row: 0, col: 2, category: 'manufacturing' },
  { name: 'VNG Games', row: 0, col: 3, category: 'energy-logistics-edu' },
  { name: 'S-Fone', row: 0, col: 4, category: 'energy-logistics-edu' },
  { name: 'Vietravel', row: 0, col: 5, category: 'energy-logistics-edu' },
  { name: 'SHB', row: 0, col: 6, category: 'banking', featuredOnHome: true },
  { name: 'ABBank', row: 0, col: 7, category: 'banking' },
  { name: 'LPBank', row: 0, col: 8, category: 'banking' },

  // Row 1
  { name: 'Unilever', row: 1, col: 0, category: 'fmcg-retail', featuredOnHome: true },
  { name: 'Mai Linh', row: 1, col: 1, category: 'energy-logistics-edu' },
  { name: 'Hoa Sen Group', row: 1, col: 2, category: 'manufacturing', featuredOnHome: true },
  { name: 'RMIT University', row: 1, col: 3, category: 'energy-logistics-edu', featuredOnHome: true },
  { name: 'Suntory PepsiCo', row: 1, col: 4, category: 'fmcg-retail' },
  { name: 'Bảo Minh', row: 1, col: 5, category: 'banking' },
  { name: 'PVcomBank', row: 1, col: 6, category: 'banking' },
  { name: 'ACB', row: 1, col: 7, category: 'banking', featuredOnHome: true },
  { name: 'HDBank', row: 1, col: 8, category: 'banking', featuredOnHome: true },

  // Row 2
  { name: 'Masan Group', row: 2, col: 0, category: 'fmcg-retail', featuredOnHome: true },
  { name: 'Nutifood', row: 2, col: 1, category: 'fmcg-retail' },
  { name: 'Tôn Đông Á', row: 2, col: 2, category: 'manufacturing', featuredOnHome: true },
  { name: 'GHN', row: 2, col: 3, category: 'energy-logistics-edu' },
  { name: 'Saigon Paper', row: 2, col: 4, category: 'manufacturing' },
  { name: 'Prudential', row: 2, col: 5, category: 'banking', featuredOnHome: true },
  { name: 'VIB', row: 2, col: 6, category: 'banking', featuredOnHome: true },
  { name: 'NCB', row: 2, col: 7, category: 'banking' },
  { name: 'SeABank', row: 2, col: 8, category: 'banking' },

  // Row 3
  { name: 'ADC', row: 3, col: 0, category: 'fmcg-retail' },
  { name: 'Nghi Son Cement', row: 3, col: 1, category: 'manufacturing' },
  { name: 'AEON', row: 3, col: 2, category: 'fmcg-retail', featuredOnHome: true },
  { name: 'Thiên Nam', row: 3, col: 3, category: 'manufacturing' },
  { name: 'Thuận Hải', row: 3, col: 4, category: 'energy-logistics-edu' },
  { name: 'SHB Finance', row: 3, col: 5, category: 'banking' },
  { name: 'SCB', row: 3, col: 6, category: 'banking' },
  { name: 'VietCapital Bank', row: 3, col: 7, category: 'banking' },
  { name: 'MB', row: 3, col: 8, category: 'banking', featuredOnHome: true },

  // Row 4
  { name: 'Gemadept', row: 4, col: 0, category: 'energy-logistics-edu', featuredOnHome: true },
  { name: 'Trung Nam Group', row: 4, col: 1, category: 'energy-logistics-edu' },
  { name: 'Vinamilk', row: 4, col: 2, category: 'fmcg-retail', featuredOnHome: true },
  { name: 'Lucky Group', row: 4, col: 3, category: 'fmcg-retail' },
  { name: 'MXP', row: 4, col: 4, category: 'manufacturing' },
  { name: 'PVFCCo', row: 4, col: 5, category: 'energy-logistics-edu' },
  { name: 'FE Credit', row: 4, col: 6, category: 'banking' },
  { name: 'OCB', row: 4, col: 7, category: 'banking', featuredOnHome: true },
  { name: 'Central Bank of Myanmar', row: 4, col: 8, category: 'banking' },
];

// Normalize alias lookup (e.g., "MB Bank" -> "MB")
const ALIAS_MAP: Record<string, string> = {
  'MB Bank': 'MB',
};

export function findClientLogo(clientName: string): ClientLogoInfo | undefined {
  const target = ALIAS_MAP[clientName] || clientName;
  return CLIENT_LOGO_CATALOG.find(
    (c) => c.name.toLowerCase() === target.toLowerCase()
  );
}

function getCategoryLabel(
  category: ClientLogoInfo['category'],
  isVi: boolean
): string {
  switch (category) {
    case 'banking':
      return isVi ? 'Tài chính & Ngân hàng' : 'Banking & Finance';
    case 'manufacturing':
      return isVi ? 'Sản xuất Công nghiệp' : 'Industrial Manufacturing';
    case 'fmcg-retail':
      return isVi ? 'FMCG & Bán lẻ' : 'FMCG & Retail';
    case 'energy-logistics-edu':
      return isVi ? 'Năng lượng, Logistics & Dịch vụ' : 'Energy, Logistics & Services';
  }
}

interface ClientLogoCellProps {
  name: string;
  scale?: number;
  showLabel?: boolean;
  onClick?: () => void;
}

export const ClientLogoCell: React.FC<ClientLogoCellProps> = ({
  name,
  scale = 0.82,
  showLabel = false,
  onClick,
}) => {
  const info = findClientLogo(name);

  if (!info) {
    return (
      <div
        onClick={onClick}
        className={`px-4 py-4 bg-white border-r border-b border-[#E5E3DF] flex items-center justify-center text-[14px] font-medium text-[#161513] ${
          onClick ? 'cursor-pointer hover:bg-[#FAF9F7] transition-colors' : ''
        }`}
      >
        {name}
      </div>
    );
  }

  const cx = COL_CENTERS[info.col];
  const cy = ROW_CENTERS[info.row];

  const boxW = Math.round(CELL_WIDTH * scale);
  const boxH = Math.round(CELL_HEIGHT * scale);
  const bgW = Math.round(IMAGE_WIDTH * scale);
  const bgH = Math.round(IMAGE_HEIGHT * scale);
  const posX = Math.round(boxW / 2 - cx * scale);
  const posY = Math.round(boxH / 2 - cy * scale);

  return (
    <div
      onClick={onClick}
      title={info.name}
      className={`group px-3 py-3.5 bg-white border-r border-b border-[#E5E3DF] flex flex-col items-center justify-center transition-colors ${
        onClick ? 'cursor-pointer hover:bg-[#FAF9F7]' : ''
      }`}
    >
      <div
        role="img"
        aria-label={info.name}
        className="shrink-0 select-none transition-transform duration-200 group-hover:scale-[1.03]"
        style={{
          width: `${boxW}px`,
          height: `${boxH}px`,
          backgroundImage: 'url("/assets/aistudio/image_1e1e0143.png")',
          backgroundSize: `${bgW}px ${bgH}px`,
          backgroundPosition: `${posX}px ${posY}px`,
          backgroundRepeat: 'no-repeat',
        }}
      />
      {showLabel && (
        <span className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.05em] text-[#78716C] group-hover:text-[#161513] transition-colors text-center">
          {info.name}
        </span>
      )}
    </div>
  );
};

// Split all 45 client logos into 2 balanced rows for Dual-Row Infinite Marquee (Option A)
const MARQUEE_ROW_1: ClientLogoInfo[] = [
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'ACB')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Vinamilk')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Hoa Sen Group')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'MB')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Unilever')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'PVOIL')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'VIB')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Masan Group')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'RMIT University')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'SHB')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Suntory PepsiCo')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Gemadept')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'LPBank')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'MinhPhu Steel Pipe')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Vietravel')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'ABBank')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Nutifood')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'VNG Games')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'PVcomBank')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Saigon Paper')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Bảo Minh')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'PepsiCo')!,
].filter(Boolean);

const MARQUEE_ROW_2: ClientLogoInfo[] = [
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'HDBank')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Tôn Đông Á')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'AEON')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Prudential')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'PVFCCo')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'OCB')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Nghi Son Cement')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'GHN')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'SeABank')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Trung Nam Group')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'NCB')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Thuận Hải')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'SCB')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Thiên Nam')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'FE Credit')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Mai Linh')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'VietCapital Bank')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'ADC')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'SHB Finance')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Lucky Group')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'MXP')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'Central Bank of Myanmar')!,
  CLIENT_LOGO_CATALOG.find((c) => c.name === 'S-Fone')!,
].filter(Boolean);

interface DualRowClientMarqueeProps {
  isVi: boolean;
  scale?: number;
  onClick?: () => void;
}

export const DualRowClientMarquee: React.FC<DualRowClientMarqueeProps> = ({
  isVi,
  scale = 0.84,
  onClick,
}) => {
  const row1TrackRef = useRef<HTMLDivElement | null>(null);
  const row2TrackRef = useRef<HTMLDivElement | null>(null);
  const isHoveredRef = useRef<boolean>(false);

  // Smooth requestAnimationFrame infinite dual-row conveyor with soft velocity deceleration on hover
  useEffect(() => {
    let animationFrameId = 0;
    let lastTime = performance.now();

    let offset1 = 0;
    let offset2 = 0;
    let velocityMultiplier = 1; // smoothly lerps between 1 (cruising) and 0.08 (hovered slow-motion)

    const baseSpeedPxPerSec = 36; // calm, dignified enterprise speed

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetMultiplier = isHoveredRef.current ? 0.06 : 1;
      velocityMultiplier += (targetMultiplier - velocityMultiplier) * 0.08;

      const delta = baseSpeedPxPerSec * velocityMultiplier * dt;

      if (row1TrackRef.current) {
        const halfWidth1 = row1TrackRef.current.scrollWidth / 2;
        if (halfWidth1 > 0) {
          offset1 -= delta;
          if (offset1 <= -halfWidth1) {
            offset1 += halfWidth1;
          }
          row1TrackRef.current.style.transform = `translate3d(${offset1.toFixed(
            2
          )}px, 0, 0)`;
        }
      }

      if (row2TrackRef.current) {
        const halfWidth2 = row2TrackRef.current.scrollWidth / 2;
        if (halfWidth2 > 0) {
          offset2 += delta;
          if (offset2 >= 0) {
            offset2 -= halfWidth2;
          }
          row2TrackRef.current.style.transform = `translate3d(${offset2.toFixed(
            2
          )}px, 0, 0)`;
        }
      }

      animationFrameId = window.requestAnimationFrame(step);
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, []);

  const boxW = Math.round(CELL_WIDTH * scale);
  const boxH = Math.round(CELL_HEIGHT * scale);
  const bgW = Math.round(IMAGE_WIDTH * scale);
  const bgH = Math.round(IMAGE_HEIGHT * scale);

  const renderCard = (info: ClientLogoInfo, keyPrefix: string, idx: number) => {
    const cx = COL_CENTERS[info.col];
    const cy = ROW_CENTERS[info.row];
    const posX = Math.round(boxW / 2 - cx * scale);
    const posY = Math.round(boxH / 2 - cy * scale);
    const sectorLabel = getCategoryLabel(info.category, isVi);

    return (
      <div
        key={`${keyPrefix}-${info.name}-${idx}`}
        onClick={onClick}
        className="group/card relative w-[164px] sm:w-[212px] h-[108px] sm:h-[126px] shrink-0 rounded-[6px] bg-white border border-white/80 hover:border-[#70CDDD] shadow-[0_8px_24px_rgba(12,32,78,0.16)] hover:shadow-[0_14px_32px_rgba(8,24,64,0.28)] hover:-translate-y-1 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 overflow-hidden"
      >
        <div
          role="img"
          aria-label={info.name}
          className="shrink-0 select-none transition-transform duration-300 group-hover/card:scale-[1.04] group-hover/card:-translate-y-1"
          style={{
            width: `${boxW}px`,
            height: `${boxH}px`,
            backgroundImage: 'url("/assets/aistudio/image_1e1e0143.png")',
            backgroundSize: `${bgW}px ${bgH}px`,
            backgroundPosition: `${posX}px ${posY}px`,
            backgroundRepeat: 'no-repeat',
          }}
        />

        {/* Subtle Sector Badge revealed on card hover */}
        <div className="pointer-events-none absolute bottom-2 left-2 right-2 text-center opacity-0 translate-y-1 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-200">
          <span className="inline-block text-[10.5px] font-mono tracking-[0.03em] text-[#1F3E9A] truncate max-w-full">
            {sectorLabel}
          </span>
        </div>
      </div>
    );
  };

  const duplicatedRow1 = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const duplicatedRow2 = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative overflow-hidden py-3 space-y-4 select-none"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
      }}
    >
      {/* Row 1: Smooth Right-to-Left Conveyor */}
      <div
        ref={row1TrackRef}
        className="flex items-center gap-4 w-max will-change-transform"
      >
        {duplicatedRow1.map((info, idx) => renderCard(info, 'r1', idx))}
      </div>

      {/* Row 2: Smooth Left-to-Right Conveyor */}
      <div
        ref={row2TrackRef}
        className="flex items-center gap-4 w-max will-change-transform"
      >
        {duplicatedRow2.map((info, idx) => renderCard(info, 'r2', idx))}
      </div>
    </div>
  );
};

// Interactive JS Canvas Dithering Pixel Matrix for the Clients Stage
export const CobaltPixelDitheringCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let cellSize = 7;
    let squareSize = 5;
    const supportsHover = window.matchMedia('(hover: hover)').matches;

    const mouse = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const isNarrow = width < 640;
      cellSize = isNarrow ? 10 : 7;
      squareSize = isNarrow ? 6 : 5;
      const dpr = isNarrow ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    };

    if (supportsHover) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    const cellHash = (c: number, r: number) => {
      const n = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
      return n - Math.floor(n);
    };

    const render = (timeMs: number) => {
      const tSec = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        if (mouse.x < -1000) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.14;
          mouse.y += (mouse.targetY - mouse.y) * 0.14;
        }
      } else {
        mouse.x = -9999;
        mouse.y = -9999;
      }

      const cols = Math.ceil(width / cellSize);
      const rows = Math.ceil(height / cellSize);
      const centerX = width * 0.5;
      const centerY = height * 0.52;
      const radiusX = width * 0.48;
      const radiusY = height * 0.48;

      for (let r = 0; r < rows; r++) {
        const py = r * cellSize;
        const ny = (py - centerY) / radiusY;
        if (Math.abs(ny) > 1.08) continue;

        for (let c = 0; c < cols; c++) {
          const px = c * cellSize;
          const nx = (px - centerX) / radiusX;
          if (Math.abs(nx) > 1.08) continue;

          const distSq = nx * nx + ny * ny;
          if (distSq > 1.05) continue;

          const radialEnvelope = Math.max(0, 1 - Math.pow(distSq, 0.85));

          const wave1 = Math.sin(c * 0.09 - tSec * 1.35 + r * 0.05);
          const wave2 = Math.cos(r * 0.11 - tSec * 0.95 - c * 0.04);
          const wave3 = Math.sin((c + r) * 0.06 + tSec * 1.8);
          const waveCombo = (wave1 + wave2 + wave3) / 3;

          const seed = cellHash(c, r);

          let cursorBoost = 0;
          if (mouse.active) {
            const dx = px - mouse.x;
            const dy = py - mouse.y;
            const dMouse = Math.sqrt(dx * dx + dy * dy);
            if (dMouse < 200) {
              const ripple = Math.sin(dMouse * 0.08 - tSec * 6) * 0.5 + 0.5;
              cursorBoost = (1 - dMouse / 200) * (0.45 + ripple * 0.35);
            }
          }

          const baseAlpha = radialEnvelope * 0.22;
          const dynamicSignal =
            radialEnvelope * (0.5 + 0.5 * waveCombo) + cursorBoost;

          let alpha = baseAlpha;
          let isHighlight = false;

          if (dynamicSignal > seed * 0.8 + 0.1) {
            const pulse =
              Math.sin(tSec * (2.2 + seed * 3.5) + seed * 12) * 0.5 + 0.5;
            alpha = Math.min(
              0.72,
              baseAlpha +
                radialEnvelope * (0.22 + pulse * 0.3) +
                cursorBoost * 0.55
            );
            isHighlight = pulse > 0.6 || cursorBoost > 0.2;
          }

          if (alpha <= 0.02) continue;

          ctx.fillStyle = isHighlight
            ? `rgba(255, 255, 255, ${alpha.toFixed(3)})`
            : `rgba(14, 124, 149, ${(alpha * 0.8).toFixed(3)})`;
          ctx.fillRect(px, py, squareSize, squareSize);
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

