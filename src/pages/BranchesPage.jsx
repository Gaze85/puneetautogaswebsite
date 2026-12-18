import { MapPin, Phone, BadgeCheck } from 'lucide-react';
import { buildTelUrl, siteConfig } from '../data/siteConfig';
import { verifiedGoogleListings } from '../data/aboutGroup';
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

      {/* 7 Verified Google Business Profiles */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Google Business Profile Registry"
            title="7 Verified Google Business Listings Across Lucknow"
            subtitle="All 7 group entities and store locations are verified on Google Business Profile for easy navigation and authentic customer reviews."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {verifiedGoogleListings.map((listing) => (
              <div
                key={listing.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-400">#{listing.id}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-[11px] font-bold text-green-800">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      <span>{listing.status}</span>
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                    {listing.businessName}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {listing.address}
                  </p>
                </div>
                <p className="mt-3 border-t border-slate-200 pt-2.5 font-mono text-[11px] font-semibold text-slate-500">
                  Store Code: {listing.storeCode}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
