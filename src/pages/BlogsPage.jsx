import { useState } from 'react';
import { BookOpen, Clock, Star, ExternalLink, CheckCircle2, X, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/blogs';
import { customerReviews, googleReviewUrl } from '../data/reviews';
import SectionHeading from '../components/common/SectionHeading';

export default function BlogsPage() {
  const [activePost, setActivePost] = useState(null);

  return (
    <div>
      {/* Header */}
      <section className="bg-slate-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Knowledge & Trust"
            title="CNG & EV Guides + Customer Reviews"
            subtitle="Read practical guides on CNG kits, mileage, safety, and electric mobility alongside verified customer stories from Lucknow."
          />
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Knowledge Base"
            title="6 Essential CNG & Clean-Mobility Guides"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-green-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-green-100 px-2.5 py-1 font-bold text-green-800">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-900">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-400">{post.date}</span>
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 hover:text-green-800"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Verified Reviews"
              title="Customer Stories Across Lucknow"
              subtitle="Real experiences from car owners, commercial fleet operators, EV buyers, and battery/tyre customers."
            />
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs font-bold text-slate-950 shadow-xs hover:bg-amber-400"
            >
              <span>Leave a Google Review</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {customerReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-amber-500" />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-green-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Verified Customer
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">“{review.quote}”</p>
                </div>
                <div className="mt-5 border-t border-slate-200 pt-3">
                  <p className="font-display text-sm font-bold text-slate-900">{review.name}</p>
                  <p className="text-xs text-slate-500">
                    {review.service} • {review.branch}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setActivePost(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-green-700">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{activePost.category}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500">{activePost.readTime}</span>
                </div>
                <h3 id="blog-modal-title" className="mt-1 font-display text-xl font-extrabold text-slate-900">
                  {activePost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <p className="rounded-xl bg-green-50 p-4 text-sm font-medium leading-relaxed text-green-950">
                {activePost.excerpt}
              </p>
              {activePost.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="font-display text-base font-bold text-slate-900">
                    {section.heading}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{section.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
