import { Link } from 'react-router-dom';
import { Megaphone, ArrowRight } from 'lucide-react';
import { officialNotices } from '../../data/documents';

export default function NoticesTicker() {
  const repeatedNotices = [...officialNotices, ...officialNotices];

  return (
    <section className="border-y border-amber-200 bg-amber-50/90 py-3">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white">
          <Megaphone className="h-3.5 w-3.5" />
          <span>Latest Notices</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-ticker gap-8 text-xs font-semibold text-slate-800 sm:text-sm">
            {repeatedNotices.map((notice, idx) => (
              <Link
                key={`${notice.id}-${idx}`}
                to="/notices-docs"
                className="inline-flex shrink-0 items-center gap-2 hover:text-green-700"
              >
                <span className="rounded bg-amber-200/80 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                  {notice.date}
                </span>
                <span>{notice.title}</span>
                <span className="text-amber-500">•</span>
              </Link>
            ))}
          </div>
        </div>

        <Link
          to="/notices-docs"
          className="hidden shrink-0 items-center gap-1 text-xs font-bold text-amber-900 hover:text-green-700 sm:inline-flex"
        >
          <span>All Notices</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
