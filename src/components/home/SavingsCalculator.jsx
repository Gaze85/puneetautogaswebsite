import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Fuel, ArrowRight, TrendingDown } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function SavingsCalculator() {
  const defaults = siteConfig.calculatorDefaults;
  const [dailyKm, setDailyKm] = useState(defaults.defaultDailyKm);

  const safeKm = Math.max(5, Math.min(300, Number(dailyKm) || 0));
  const petrolCostPerKm = defaults.petrolPricePerLitre / defaults.petrolMileageKmPerL;
  const cngCostPerKm = defaults.cngPricePerKg / defaults.cngMileageKmPerKg;
  const savingsPerKm = Math.max(0, petrolCostPerKm - cngCostPerKm);

  const monthlySavings = Math.round(safeKm * 30 * savingsPerKm);
  const yearlySavings = Math.round(safeKm * 365 * savingsPerKm);
  const monthlyPetrolSpend = Math.round(safeKm * 30 * petrolCostPerKm);
  const monthlyCngSpend = Math.round(safeKm * 30 * cngCostPerKm);

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-800">
              <Calculator className="h-3.5 w-3.5" />
              <span>CNG vs Petrol Savings Calculator</span>
            </span>

            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              See How Much You Save Monthly With Sequential CNG
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Adjust your daily Lucknow driving distance to estimate fuel savings with an RTO-approved CNG kit.
            </p>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="daily-km-input" className="text-sm font-bold text-slate-800">
                  Daily Driving Distance (km/day)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="daily-km-input"
                    type="number"
                    min={5}
                    max={300}
                    value={dailyKm}
                    onChange={(e) => setDailyKm(e.target.value)}
                    className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-right font-display text-base font-bold text-slate-900 focus:border-green-600 focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-slate-500">km</span>
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={200}
                value={Math.min(200, safeKm)}
                onChange={(e) => setDailyKm(Number(e.target.value))}
                aria-label="Daily driving distance slider"
                className="eco-range mt-4 w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-400">
                <span>5 km</span>
                <span>50 km</span>
                <span>100 km</span>
                <span>200 km</span>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Estimated using Petrol ₹{defaults.petrolPricePerLitre}/L ({defaults.petrolMileageKmPerL} km/L) vs CNG ₹{defaults.cngPricePerKg}/kg ({defaults.cngMileageKmPerKg} km/kg). Actual savings vary by car model &amp; traffic.
            </p>
          </div>

          {/* Right Output Card */}
          <div className="rounded-2xl bg-slate-900 p-6 text-white sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-green-400">
                <TrendingDown className="h-4 w-4" />
                <span>Your Estimated CNG Savings</span>
              </div>
              <Fuel className="h-5 w-5 text-amber-400" />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-green-500/30 bg-green-600/15 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-green-300">
                  Monthly Savings
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-white">
                  ₹{monthlySavings.toLocaleString('en-IN')}
                </p>
                <p className="mt-1 text-xs text-slate-300">per 30 days</p>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  Yearly Savings
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-amber-400">
                  ₹{yearlySavings.toLocaleString('en-IN')}
                </p>
                <p className="mt-1 text-xs text-slate-300">per 365 days</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-800/70 p-4 text-xs">
              <div>
                <span className="text-slate-400">Est. Petrol Spend / mo</span>
                <p className="mt-0.5 text-base font-bold text-slate-200 line-through decoration-rose-400">
                  ₹{monthlyPetrolSpend.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <span className="text-slate-400">Est. CNG Spend / mo</span>
                <p className="mt-0.5 text-base font-bold text-green-400">
                  ₹{monthlyCngSpend.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <Link
              to="/contact?service=Sequential%20CNG%20Kit%20Installation"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-green-700"
            >
              <span>Book CNG Kit Installation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
