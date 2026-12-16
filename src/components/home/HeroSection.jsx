import { Link } from 'react-router-dom';
import { Award, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../../data/siteConfig';

export default function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-green-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Text Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800 shadow-xs">
            <Award className="h-4 w-4 text-amber-600" />
            <span>{hero.badge}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {hero.headline}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {hero.subheadline}
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to={hero.primaryCta.path}
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-900 shadow-xs transition-all hover:border-green-400 hover:bg-green-50 hover:text-green-800"
            >
              <MessageCircle className="h-4 w-4 text-green-600" />
              <span>{hero.secondaryCta.label}</span>
            </a>
          </div>
        </div>

        {/* Visual Column */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 p-2 shadow-xl">
            <img
              src={hero.image}
              alt="Puneet Auto Gas CNG, EV, Tyre and Battery Hub Lucknow"
              className="w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
