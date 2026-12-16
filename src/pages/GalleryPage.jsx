import { useState } from 'react';
import { Image as ImageIcon, Play, X, Maximize2, Video } from 'lucide-react';
import { beforeAfterItems, mediaGalleryItems } from '../data/gallery';
import SectionHeading from '../components/common/SectionHeading';
import BeforeAfterSlider from '../components/gallery/BeforeAfterSlider';

const mediaTabs = [
  { id: 'all', label: 'All Media' },
  { id: 'photo', label: 'Photos' },
  { id: 'video', label: 'Videos' },
];

export default function GalleryPage() {
  const [mediaTab, setMediaTab] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredMedia =
    mediaTab === 'all'
      ? mediaGalleryItems
      : mediaGalleryItems.filter((item) => item.type === mediaTab);

  return (
    <div>
      {/* Header */}
      <section className="bg-slate-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Visual Showcase"
            title="Before & After Fitments + Photo & Video Gallery"
            subtitle="Inspect real CNG boot cradles, sequential engine bay layouts, EV showroom floors, and hydrotesting bays."
          />
        </div>
      </section>

      {/* Before & After Comparison Sliders */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Interactive Comparison"
            title="Before & After Auto Sales & CNG Fitment"
            subtitle="Drag the green handle left or right (supports mouse & touch) to compare before and after workmanship."
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {beforeAfterItems.map((item, idx) => (
              <div key={item.id} className={idx === 2 ? 'lg:col-span-2 lg:mx-auto lg:w-2/3' : ''}>
                <BeforeAfterSlider item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photos & Videos Gallery */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Images & Videos"
              title="Workshop, Showroom & Hydrotesting Gallery"
            />
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery media">
              {mediaTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === tab.id}
                  onClick={() => setMediaTab(tab.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    mediaTab === tab.id
                      ? 'bg-green-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMedia.map((item) => {
              const isVideo = item.type === 'video';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all hover:border-green-300 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={isVideo ? item.thumbnail : item.src}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 opacity-90 transition-opacity group-hover:bg-slate-950/40">
                      {isVideo ? (
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg">
                          <Play className="ml-0.5 h-5 w-5 fill-white" />
                        </span>
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-bold text-white">
                      {isVideo ? <Video className="h-3 w-3 text-green-400" /> : <ImageIcon className="h-3 w-3 text-amber-400" />}
                      <span>{isVideo ? `Video • ${item.duration}` : 'Photo'}</span>
                    </span>
                  </div>

                  <div className="p-5">
                    <span className="text-xs font-semibold text-slate-400">{item.date}</span>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-900 group-hover:text-green-700">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox / Video Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div>
                <h3 className="font-display text-base font-bold sm:text-lg">{lightboxItem.title}</h3>
                <p className="text-xs text-slate-400">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close media modal"
                className="rounded-lg bg-slate-800 p-2 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-black">
              {lightboxItem.type === 'photo' ? (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="mx-auto max-h-[75vh] w-full object-contain"
                />
              ) : lightboxItem.videoType === 'youtube' ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={lightboxItem.embedUrl}
                    title={lightboxItem.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              ) : lightboxItem.videoSrc ? (
                <video
                  src={lightboxItem.videoSrc}
                  controls
                  autoPlay
                  className="mx-auto max-h-[75vh] w-full"
                />
              ) : (
                <div className="flex aspect-video flex-col items-center justify-center p-8 text-center">
                  <Video className="h-12 w-12 text-green-400" />
                  <p className="mt-3 font-display text-lg font-bold text-white">
                    Local MP4 Video Slot Ready
                  </p>
                  <p className="mt-1 max-w-md text-xs text-slate-400">
                    Place your MP4 clip in <code className="text-green-400">public/videos/</code> and set <code className="text-green-400">videoSrc</code> inside <code className="text-green-400">src/data/gallery.js</code> for instant native playback.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
