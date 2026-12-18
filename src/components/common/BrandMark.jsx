import { siteConfig } from '../../data/siteConfig';

export default function BrandMark({ size = 'md', showSubtitle = false, lightText = false }) {
  const circleSizes = {
    sm: 'h-10 w-10',
    md: 'h-11 w-11 sm:h-12 sm:w-12',
    lg: 'h-14 w-14',
  };

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-sm ring-1 ${
          lightText ? 'ring-white/25' : 'ring-slate-200'
        } ${circleSizes[size]}`}
      >
        <img
          src={siteConfig.logoImage}
          alt={`${siteConfig.shortBrandName} Logo`}
          className="h-full w-full rounded-full object-contain"
        />
      </div>
      <div className="leading-tight">
        <span
          className={`block font-display text-base font-extrabold tracking-tight sm:text-lg ${
            lightText ? 'text-white' : 'text-slate-900'
          }`}
        >
          {siteConfig.shortBrandName}
        </span>
        {showSubtitle ? (
          <span
            className={`block text-[11px] font-medium ${
              lightText ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {siteConfig.coBrandName} • {siteConfig.city}
          </span>
        ) : (
          <span
            className={`block text-[11px] font-semibold uppercase tracking-wider ${
              lightText ? 'text-amber-400' : 'text-green-700'
            }`}
          >
            {siteConfig.yearsServed} Years • Lucknow
          </span>
        )}
      </div>
    </div>
  );
}
