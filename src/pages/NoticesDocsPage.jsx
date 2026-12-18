import { useState } from 'react';
import { Megaphone, FileCheck2, Lock, Eye, Calendar, MapPin, Award } from 'lucide-react';
import { officialNotices, officialDocuments } from '../data/documents';
import { historicalAwards } from '../data/aboutGroup';
import SectionHeading from '../components/common/SectionHeading';
import DocumentViewerModal from '../components/docs/DocumentViewerModal';

const priorityBadge = {
  Important: 'bg-amber-100 text-amber-900 ring-1 ring-amber-300',
  'RTO Update': 'bg-green-100 text-green-900 ring-1 ring-green-300',
  Showroom: 'bg-teal-100 text-teal-900 ring-1 ring-teal-300',
  Service: 'bg-slate-100 text-slate-800 ring-1 ring-slate-300',
};

export default function NoticesDocsPage() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <div>
      {/* Header */}
      <section className="bg-slate-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Transparency & Compliance"
            title="Official Notices Board & Verified Approvals Vault"
            subtitle="Stay updated on CNG hydrotesting schedules, Lucknow RTO guidelines, and view our redacted official registrations."
          />
        </div>
      </section>

      {/* Official Notices Board */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Megaphone className="h-6 w-6 text-amber-600" />
            <h2 className="font-display text-2xl font-extrabold text-slate-900">
              Official Notices &amp; Announcements
            </h2>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {officialNotices.map((notice) => (
              <article
                key={notice.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-amber-300 hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      priorityBadge[notice.priority] || priorityBadge.Service
                    }`}
                  >
                    {notice.priority}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{notice.date}</span>
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                  {notice.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {notice.summary}
                </p>

                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-green-700">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Applicable: {notice.branch}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Official Documents Vault */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Verified Credentials"
            title="Official Documents & Approvals Vault"
            subtitle="All certificates carry a privacy redaction badge and watermarked preview for safe public inspection."
          />

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {officialDocuments.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-xs transition-all hover:border-green-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700">
                      <FileCheck2 className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200">
                      <Lock className="h-3 w-3" />
                      <span>Redacted</span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{doc.authority}</p>

                  <div className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Masked Reference ID
                    </span>
                    <span className="font-mono font-bold text-slate-900">{doc.maskedId}</span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{doc.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-green-700"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Watermarked Doc</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognitions */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Milestones & Recognitions"
            title="Government Authorizations, OEM Certificates & Press"
            subtitle="Verified historical certifications spanning Italian Tartarini & Hovel gas systems, ISO 9001:2000 compliance, and U.P. Government recognitions."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {historicalAwards.map((award) => (
              <article
                key={award.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
                    <Award className="h-3.5 w-3.5" />
                    <span>{award.year}</span>
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                  {award.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-green-700">{award.issuer}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{award.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DocumentViewerModal document={selectedDoc} onClose={() => setSelectedDoc(null)} />
    </div>
  );
}
