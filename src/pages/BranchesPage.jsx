import { MapPin, Phone } from 'lucide-react';
import { buildTelUrl, siteConfig } from '../data/siteConfig';
import SectionHeading from '../components/common/SectionHeading';
import BranchDirectorySection from '../components/branches/BranchDirectorySection';

export default function BranchesPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-slate-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              dark
              eyebrow="Lucknow Network • 6 Branches"
              title="All Puneet Auto Gas & Puneet Tyre & Battery Branches"
              subtitle="Find the right Lucknow branch for CNG installation, 3-year hydrotesting, Odysse/Tez/Mayuri EVs, branded tyres, or Exide batteries."
            />
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-700 bg-slate-800/80 px-5 py-3.5 text-sm">
              <MapPin className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-xs text-slate-400">Central Hotline</p>
                <a
                  href={buildTelUrl(siteConfig.phone)}
                  className="inline-flex items-center gap-1.5 font-bold text-white hover:text-green-400"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Branch Directory */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BranchDirectorySection />
        </div>
      </section>
    </div>
  );
}
