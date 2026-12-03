import React from 'react';
import minerLogoImg from '../assets/images/miner_app_logo_1796325646050.jpg';

interface MinerLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  useRasterEmblem?: boolean;
}

/**
 * MINER Logo (MIN = Minería | ER = Energía)
 * Sigue la línea geométrica prismática de PRISMA by AKME:
 * - Cúpula superior: Prisma cristalino cian (#38BDF8) que representa ER (Energía, Litio, Geotermia).
 * - Base inferior: Estratos geológicos y punta de perforación diamantina en ámbar dorado (#F59E0B) que representa MIN (Minería & Perforación).
 */
export const MinerLogoMarkSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="MINER by Prisma Logo"
  >
    <defs>
      <linearGradient id="minerPrismCyan" x1="32" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E0F2FE" />
        <stop offset="45%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
      <linearGradient id="minerStrataAmber" x1="10" y1="30" x2="54" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="45%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <linearGradient id="minerBgHex" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0F172A" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
    </defs>

    {/* Escudo Hexagonal de Fondo estilo Prisma */}
    <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#minerBgHex)" stroke="#1E293B" strokeWidth="2" />

    {/* Cúpula Superior: Prisma Energético (ER = ENERGÍA) */}
    <polygon
      points="32,8 12,30 32,37 52,30"
      fill="url(#minerPrismCyan)"
      fillOpacity="0.25"
      stroke="#38BDF8"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Faceta Central Luminosa del Prisma */}
    <polygon
      points="32,8 23,30 32,37 41,30"
      fill="url(#minerPrismCyan)"
      fillOpacity="0.85"
      stroke="#E0F2FE"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Núcleo / Haz Vertical de Energía */}
    <line x1="32" y1="8" x2="32" y2="37" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />

    {/* Base Inferior: Estratos Geológicos & Corona de Perforación (MIN = MINERÍA) */}
    {/* Estrato 1 */}
    <path
      d="M12 34 L32 45 L52 34 L52 39 L32 50 L12 39 Z"
      fill="url(#minerStrataAmber)"
    />
    {/* Estrato 2 + Punta de Trépano / Corona Diamantina */}
    <path
      d="M12 43 L32 54 L52 43 L52 47.5 L32 59 L12 47.5 Z"
      fill="url(#minerStrataAmber)"
      opacity="0.9"
    />
    {/* Borde Metálico del Prisma hacia los Estratos */}
    <polyline
      points="12,30 32,8 52,30"
      stroke="#F59E0B"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const MinerBrandLogo: React.FC<MinerLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  useRasterEmblem = false,
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div className="inline-flex items-center gap-2.5 select-none shrink-0">
      {useRasterEmblem ? (
        <img
          src={minerLogoImg}
          alt="MINER — Minería & Energía"
          className={`${iconSizes[size]} rounded-xl object-cover border border-amber-500/40 shadow-sm shrink-0`}
        />
      ) : (
        <MinerLogoMarkSvg className={`${iconSizes[size]} shrink-0`} />
      )}

      <div className="leading-none">
        <div className={`${titleSizes[size]} font-extrabold tracking-tight flex items-center`}>
          <span className="text-amber-400">MIN</span>
          <span className="text-sky-400">ER</span>
          <span className="ml-2 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 tracking-normal">
            by PRISMA
          </span>
        </div>
        {showSubtitle && (
          <div className="text-[10px] font-mono tracking-wider text-slate-400 mt-0.5 uppercase">
            <span className="text-amber-400/90 font-semibold">MIN</span>ERÍA ·{' '}
            <span className="text-sky-400/90 font-semibold">ER</span> ENERGÍA
          </div>
        )}
      </div>
    </div>
  );
};

export { minerLogoImg };
