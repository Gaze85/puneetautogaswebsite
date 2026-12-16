import { Mail, Phone, Instagram, Facebook, Youtube, Clock } from 'lucide-react';
import { buildTelUrl, siteConfig } from '../../data/siteConfig';

export default function TopUtilityBar() {
  return (
    <div className="bg-slate-900 text-slate-200 border-b border-slate-800">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={buildTelUrl(siteConfig.phone)}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-green-400 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-green-400" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-green-400 transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-amber-400" />
            <span>{siteConfig.email}</span>
          </a>
          <span className="hidden items-center gap-1.5 text-slate-400 md:inline-flex">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            <span>{siteConfig.workingHours}</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-slate-400 sm:inline">Lucknow&apos;s {siteConfig.yearsServed} Years Trusted Hub</span>
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.socialLinks.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Facebook className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.socialLinks.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <Youtube className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
