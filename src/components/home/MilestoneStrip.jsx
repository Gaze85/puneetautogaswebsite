import { ShieldCheck, Building2, Users, Award } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import AnimatedCounter from '../common/AnimatedCounter';

const icons = [Award, Building2, Users, ShieldCheck];

export default function MilestoneStrip() {
  return (
    <section className="border-y border-slate-800 bg-slate-900 py-8 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {siteConfig.milestones.map((stat, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-800/40 p-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600/20 text-green-400 ring-1 ring-green-500/30">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-300 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
