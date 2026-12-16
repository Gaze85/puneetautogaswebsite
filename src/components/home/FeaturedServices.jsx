import { Link } from 'react-router-dom';
import { Flame, ShieldCheck, Zap, CircleDot, BatteryCharging, ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const featuredCards = [
  {
    title: 'CNG Conversion Kits',
    category: 'cng-kits',
    badge: 'Lovato • Gastech',
    description:
      'RTO-approved Sequential & Conventional CNG kits for petrol cars and commercial autos with clean wiring.',
    icon: Flame,
    accentClass: 'bg-green-100 text-green-700',
  },
  {
    title: 'CNG Cylinder Hydrotesting',
    category: 'hydrotesting',
    badge: 'PESO Compliant',
    description:
      'Mandatory 3-year 250-bar hydrostatic testing, internal cleaning, valve inspection & certification.',
    icon: ShieldCheck,
    accentClass: 'bg-amber-100 text-amber-700',
  },
  {
    title: 'Electric Vehicles & E-Rickshaws',
    category: 'ev',
    badge: 'Odysse • Tez • Mayuri',
    description:
      'Authorized EV showroom on Ring Road for electric scooters, passenger e-rickshaws & cargo loaders.',
    icon: Zap,
    accentClass: 'bg-teal-100 text-teal-700',
    isEv: true,
  },
  {
    title: 'Branded Tyres & Batteries',
    category: 'tyres',
    badge: 'CEAT • Apollo • Exide',
    description:
      'Genuine car/bike tyres plus Exide automotive, tubular inverter, and solar PCU/panel solutions.',
    icon: CircleDot,
    accentClass: 'bg-slate-100 text-slate-800',
  },
];

export default function FeaturedServices() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our Core Divisions"
            title="Complete Clean-Fuel, EV, Tyre & Battery Solutions"
            subtitle="Explore certified products and services backed by specialist teams across 6 Lucknow locations."
          />
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800"
          >
            <span>Explore All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                to={`/services?category=${card.category}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-green-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.accentClass}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        card.isEv
                          ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900 group-hover:text-green-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-green-700">
                  <span>View Specs &amp; Quote</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Solar & Inverter Quick Callout */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-green-200 bg-green-50/70 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
              <BatteryCharging className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-slate-900 sm:text-base">
                Looking for Exide Tubular Inverter Batteries or Exide Solar PCU &amp; Panels?
              </p>
              <p className="text-xs text-slate-600 sm:text-sm">
                Instant old-battery exchange discount &amp; digital warranty registration at Ring Road, Gomtinagar, Jankipuram &amp; Raebareli Road.
              </p>
            </div>
          </div>
          <Link
            to="/services?category=batteries-solar"
            className="shrink-0 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
          >
            Battery &amp; Solar Lineup
          </Link>
        </div>
      </div>
    </section>
  );
}
