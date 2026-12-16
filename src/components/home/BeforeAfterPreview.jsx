import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { beforeAfterItems } from '../../data/gallery';
import SectionHeading from '../common/SectionHeading';
import BeforeAfterSlider from '../gallery/BeforeAfterSlider';

export default function BeforeAfterPreview() {
  const [selectedId, setSelectedId] = useState(beforeAfterItems[0]?.id);
  const currentItem =
    beforeAfterItems.find((item) => item.id === selectedId) || beforeAfterItems[0];

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Workmanship Proof"
            title="Before & After Fitment & Vehicle Conditioning"
            subtitle="Slide to inspect our raised cylinder stands, zero-splice sequential engine bays, and showroom prep."
          />
          <Link
            to="/gallery"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800"
          >
            <span>Open Full Media Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {beforeAfterItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                item.id === currentItem.id
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50'
              }`}
            >
              {item.category}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <BeforeAfterSlider key={currentItem.id} item={currentItem} />
        </div>
      </div>
    </section>
  );
}
