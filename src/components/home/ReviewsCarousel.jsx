import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, ExternalLink, CheckCircle2 } from 'lucide-react';
import { customerReviews, googleReviewUrl } from '../../data/reviews';
import SectionHeading from '../common/SectionHeading';

export default function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = customerReviews.length;

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // Show 3 cards on desktop starting at activeIndex
  const visibleReviews = [0, 1, 2].map(
    (offset) => customerReviews[(activeIndex + offset) % total]
  );

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Customer Trust"
            title="What Lucknow Drivers & Fleet Owners Say"
            subtitle="Verified feedback across CNG conversion, cylinder hydrotesting, EV sales, tyres, and Exide batteries."
          />

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous customer review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:border-green-400 hover:bg-green-50 hover:text-green-700"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next customer review"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:border-green-400 hover:bg-green-50 hover:text-green-700"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
            >
              <span>Leave a Google Review</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {visibleReviews.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 ${
                index > 0 ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-500" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-green-600/40" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-slate-900">{review.name}</p>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-green-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {review.service} • {review.branch}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {customerReviews.map((rev, idx) => (
            <button
              key={rev.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show review ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? 'w-7 bg-green-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
