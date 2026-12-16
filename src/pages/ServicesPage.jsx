import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, CalendarCheck2 } from 'lucide-react';
import { serviceCategories, servicesList } from '../data/services';
import { buildWhatsAppUrl } from '../data/siteConfig';
import SectionHeading from '../components/common/SectionHeading';

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(
    serviceCategories.some((c) => c.id === initialCat) ? initialCat : 'all'
  );

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && serviceCategories.some((c) => c.id === paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const handleSelectCategory = (id) => {
    setActiveCategory(id);
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: id });
    }
  };

  const filteredServices =
    activeCategory === 'all'
      ? servicesList
      : servicesList.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Header */}
      <section className="bg-slate-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Authorized Products & Services"
            title="CNG Kits, Hydrotesting, EVs, Tyres & Exide Batteries"
            subtitle="Every installation and product is backed by genuine manufacturer warranty, RTO/PESO compliance, and instant WhatsApp price quotes."
          />
        </div>
      </section>

      {/* Filter Tabs & Cards */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter services and products"
          >
            {serviceCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    isSelected
                      ? 'bg-green-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50 hover:text-green-800'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const whatsappMsg = `Hello Puneet Auto Gas Team, please share price, availability & details for ${service.whatsappProduct}.`;
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-green-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          service.isEv
                            ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200'
                            : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                        }`}
                      >
                        {service.badge}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
                      {service.title}
                    </h2>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {service.brands.map((brand) => (
                        <span
                          key={brand}
                          className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700"
                        >
                          {brand}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {service.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(service.contactPhone, whatsappMsg)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-green-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-3 text-xs font-bold text-slate-700 hover:border-green-300 hover:bg-green-50"
                    >
                      <CalendarCheck2 className="h-4 w-4" />
                      <span>Book</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
