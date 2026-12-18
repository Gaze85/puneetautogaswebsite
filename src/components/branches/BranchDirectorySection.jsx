import { useState } from 'react';
import { MapPin, Phone, MessageCircle, Navigation, UserCheck } from 'lucide-react';
import { branches, branchFilterOptions } from '../../data/branches';
import { buildTelUrl, buildWhatsAppUrl } from '../../data/siteConfig';

export default function BranchDirectorySection({ maxItems = null }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredBranches =
    activeFilter === 'all'
      ? branches
      : branches.filter((branch) => branch.categories.includes(activeFilter));

  const visibleBranches = maxItems ? filteredBranches.slice(0, maxItems) : filteredBranches;

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter branches by service">
        {branchFilterOptions.map((option) => {
          const isSelected = activeFilter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(option.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                isSelected
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50 hover:text-green-800'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Branch Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleBranches.map((branch) => {
          const isEvBranch = branch.categories.includes('ev') && branch.categories.length === 1;
          const whatsappMsg = `Hello Puneet Auto Gas Team, I would like directions/service info for ${branch.name}.`;

          return (
            <article
              key={branch.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-green-300 hover:shadow-md"
            >
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={branch.image}
                  alt={branch.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${
                    isEvBranch
                      ? 'bg-teal-600 text-white'
                      : branch.badge === 'Head Office'
                      ? 'bg-amber-600 text-white'
                      : 'bg-green-600 text-white'
                  }`}
                >
                  {branch.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold leading-snug text-slate-900">
                  {branch.name}
                </h3>

                <p className="mt-2.5 flex items-start gap-2 text-sm text-slate-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                  <span>{branch.address}</span>
                </p>

                {branch.googleProfileTag && (
                  <p className="mt-2 rounded-lg bg-green-50 px-2.5 py-1.5 text-[11px] font-semibold text-green-800">
                    {branch.googleProfileTag}
                  </p>
                )}

                {/* What They Do Tags */}
                <div className="mt-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    What They Do
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {branch.whatTheyDo.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                          isEvBranch
                            ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200'
                            : 'bg-green-50 text-green-800 ring-1 ring-green-200'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Assigned Staff */}
                <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <UserCheck className="h-3.5 w-3.5 text-amber-600" />
                    <span>Branch Contacts</span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {branch.contacts.map((c) => (
                      <li key={`${c.name}-${c.phone}`} className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-800">
                          {c.name}{' '}
                          <span className="font-normal text-slate-500">({c.department})</span>
                        </span>
                        <a
                          href={buildTelUrl(c.phone)}
                          className="font-bold text-green-700 hover:underline"
                        >
                          {c.phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 grid grid-cols-3 gap-2 pt-2">
                  <a
                    href={buildTelUrl(branch.primaryPhone)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-800"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(branch.primaryPhone, whatsappMsg)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-green-600 px-2.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-green-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:border-green-300 hover:bg-green-50 hover:text-green-800"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
