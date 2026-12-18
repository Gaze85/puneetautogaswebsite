import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from '../../data/siteConfig';
import BrandMark from '../common/BrandMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { label: 'Sequential & Auto CNG Kits', path: '/services?category=cng-kits' },
    { label: 'CNG Cylinder Hydrotesting', path: '/services?category=hydrotesting' },
    { label: 'Odysse, Tez & Mayuri EVs', path: '/services?category=ev' },
    { label: 'CEAT, Apollo & Yokohama Tyres', path: '/services?category=tyres' },
    { label: 'Exide Batteries & Solar', path: '/services?category=batteries-solar' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pb-16 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & About */}
          <div>
            <BrandMark showSubtitle lightText />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {siteConfig.aboutShort}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-300 hover:text-green-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Book / Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-green-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Head Office */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Head Office (Lucknow)
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                <span className="text-slate-300">{siteConfig.headOfficeAddress}</span>
              </li>
              <li className="text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Regd. Office:</span>{' '}
                {siteConfig.registeredOfficeAddress}
              </li>
              <li>
                <a
                  href={buildTelUrl(siteConfig.phone)}
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-green-400 transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-green-400" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-green-400 transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>
            <Link
              to="/branches"
              className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-green-400 hover:text-green-300"
            >
              View All 6 Branches →
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {currentYear} {siteConfig.companyName} &amp; {siteConfig.coBrandName}. All rights
            reserved.
          </p>
          <p>Serving Lucknow with RTO &amp; PESO Compliant Automotive Solutions</p>
        </div>
      </div>
    </footer>
  );
}
