import { MessageCircle, Instagram, Facebook, Youtube, Phone } from 'lucide-react';
import { buildTelUrl, buildWhatsAppUrl, siteConfig } from '../../data/siteConfig';

export default function FloatingSocialDock() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    siteConfig.defaultWhatsAppMessage
  );
  const telUrl = buildTelUrl(siteConfig.phone);

  const items = [
    {
      label: 'WhatsApp',
      href: whatsappUrl,
      icon: MessageCircle,
      external: true,
      desktopClass: 'bg-green-600 text-white hover:bg-green-700',
      mobileClass: 'text-green-600',
    },
    {
      label: 'Call',
      href: telUrl,
      icon: Phone,
      external: false,
      desktopClass: 'bg-slate-900 text-white hover:bg-slate-800',
      mobileClass: 'text-slate-900',
    },
    {
      label: 'Instagram',
      href: siteConfig.socialLinks.instagram,
      icon: Instagram,
      external: true,
      desktopClass: 'bg-white text-slate-700 hover:bg-pink-50 hover:text-pink-600',
      mobileClass: 'text-pink-600',
    },
    {
      label: 'Facebook',
      href: siteConfig.socialLinks.facebook,
      icon: Facebook,
      external: true,
      desktopClass: 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-600',
      mobileClass: 'text-blue-600',
    },
    {
      label: 'YouTube',
      href: siteConfig.socialLinks.youtube,
      icon: Youtube,
      external: true,
      desktopClass: 'bg-white text-slate-700 hover:bg-red-50 hover:text-red-600',
      mobileClass: 'text-red-600',
    },
  ];

  return (
    <>
      {/* Desktop Right-Side Floating Vertical Dock */}
      <aside
        aria-label="Quick Contact & Social Dock"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 rounded-2xl border border-slate-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-md md:flex"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              title={item.label}
              aria-label={item.label}
              className={`group relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 transition-all ${item.desktopClass}`}
            >
              <Icon className="h-5 w-5" />
              <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </a>
          );
        })}
      </aside>

      {/* Mobile Compact Bottom Dock */}
      <nav
        aria-label="Mobile Quick Contact Bar"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/95 py-1.5 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] backdrop-blur-md md:hidden"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${item.mobileClass}`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
