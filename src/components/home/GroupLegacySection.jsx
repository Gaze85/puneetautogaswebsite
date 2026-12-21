import { Link } from 'react-router-dom';
import { Award, Building2, Handshake, ArrowRight, Newspaper } from 'lucide-react';
import { groupOverview, institutionalClients } from '../../data/aboutGroup';
import { ownerProfile, coDirectorProfile, seniorExecutiveProfile } from '../../data/team';
import SectionHeading from '../common/SectionHeading';

export default function GroupLegacySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-lg sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              dark
              eyebrow="Puneet — The Group of Companies"
              title="Founded in 1998 by Mr. R.S. Jaiswal (Puneet)"
              subtitle={groupOverview.intro}
            />

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-800/70 p-4">
                <img
                  src={ownerProfile.photo}
                  alt={ownerProfile.name}
                  className="mb-3 h-24 w-24 rounded-2xl border-2 border-amber-500/80 bg-white object-cover object-top shadow-md"
                />
                <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Managing Director
                </p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {ownerProfile.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Started 1998 • Regd. 2004 • Pvt. Ltd. 2014
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-800/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-green-400">
                  CEO &amp; Director
                </p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {coDirectorProfile.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Operations, Compliance &amp; Welfare Leadership
                </p>
              </div>
              <div className="flex flex-col items-start gap-4 rounded-2xl border border-slate-800 bg-slate-800/70 p-4 sm:col-span-2 sm:flex-row sm:items-center">
                <img
                  src={seniorExecutiveProfile.photo}
                  alt={seniorExecutiveProfile.name}
                  className="h-20 w-20 shrink-0 rounded-2xl border-2 border-green-500/80 bg-slate-100 object-cover object-top shadow-md"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-green-400">
                    Senior Executive Manager • ~20 Years
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-white">
                    {seniorExecutiveProfile.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Puneet Auto Gas Headquarters, Ring Road, Lucknow
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white hover:bg-green-700"
              >
                <span>Read Our Full 1998–2026 Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-bold text-slate-100 hover:bg-slate-700"
              >
                <span>Meet Department Specialists</span>
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-400">
                <Handshake className="h-4 w-4" />
                <span>Institutional &amp; Fleet Trust</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {institutionalClients.map((client) => (
                  <div
                    key={client.organization}
                    className="rounded-xl border border-slate-700 bg-slate-900/70 p-3"
                  >
                    <p className="font-display text-xs font-bold text-white">
                      {client.organization}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{client.achievement}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Newspaper className="h-4 w-4" />
                <span>{groupOverview.pressHighlight.source}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                {groupOverview.pressHighlight.text}
              </p>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-800/60 px-4 py-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Building2 className="h-4 w-4 text-green-400" />
                6 Group Companies
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Award className="h-4 w-4 text-amber-400" />
                ISO &amp; UP Govt. Certified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
