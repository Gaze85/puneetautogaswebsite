import { siteConfig } from '../../data/siteConfig';

export default function BrandMark({ size = 'md', showSubtitle = false, lightText = false }) {
  const circleSizes = {
    sm: 'h-9 w-9 text-base',
    md: 'h-10 w-10 text-lg',
    lg: 'h-12 w-12 text-xl',
  };

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`relative flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 font-display font-extrabold text-white shadow-sm ring-2 ring-amber-500/90 ${circleSizes[size]}`}
        aria-hidden="true"
      >
        <span>{siteConfig.monogram}</span>
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-amber-500" />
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
