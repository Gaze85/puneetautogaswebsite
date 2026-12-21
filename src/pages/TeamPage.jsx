import { Phone, MessageCircle, Award, MapPin, CheckCircle2, Briefcase } from 'lucide-react';
import { coDirectorProfile, ownerProfile, seniorExecutiveProfile, staffDepartments } from '../data/team';
import { buildTelUrl, buildWhatsAppUrl } from '../data/siteConfig';
import SectionHeading from '../components/common/SectionHeading';

const accentStyles = {
  green: {
    headerBg: 'bg-green-50 border-green-200',
    badge: 'bg-green-100 text-green-800',
    dot: 'bg-green-600',
  },
  teal: {
    headerBg: 'bg-teal-50 border-teal-200',
    badge: 'bg-teal-100 text-teal-800',
    dot: 'bg-teal-600',
  },
  amber: {
    headerBg: 'bg-amber-50 border-amber-200',
    badge: 'bg-amber-100 text-amber-800',
    dot: 'bg-amber-600',
  },
  slate: {
    headerBg: 'bg-slate-100 border-slate-200',
    badge: 'bg-slate-200 text-slate-800',
    dot: 'bg-slate-800',
  },
};

export default function TeamPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-slate-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Specialist Directory"
            title="Leadership & Team — Whom to Contact for What"
            subtitle="Reach the exact department specialist across our 6 Lucknow locations in one tap—no call transfers, no guesswork."
          />
        </div>
      </section>

      {/* Owner Spotlight (Full Width) */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6 text-white shadow-lg sm:p-10">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-col items-start gap-6">
                <div className="h-48 w-44 overflow-hidden rounded-2xl border-2 border-amber-500/80 bg-white shadow-xl sm:h-56 sm:w-52">
                  <img
                    src={ownerProfile.photo}
                    alt={ownerProfile.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/40">
                    <Award className="h-3.5 w-3.5" />
                    <span>{ownerProfile.tenure}</span>
                  </span>

                  <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {ownerProfile.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-green-400">
                    {ownerProfile.title}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {ownerProfile.bio}
                  </p>

                  <blockquote className="mt-5 rounded-2xl border border-slate-700 bg-slate-800/70 p-4 text-sm italic leading-relaxed text-slate-100">
                    {ownerProfile.message}
                  </blockquote>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {ownerProfile.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-100"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-400" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Co-Director / CEO Card */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                  {coDirectorProfile.tenure}
                </span>
                <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {coDirectorProfile.name}
                </h3>
                <p className="text-sm font-semibold text-green-700">{coDirectorProfile.title}</p>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-600">
                  {coDirectorProfile.bio}
                </p>
              </div>
            </div>
          </div>

          {/* Senior Executive Manager — Under R.S. Jaiswal */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <img
                src={seniorExecutiveProfile.photo}
                alt={seniorExecutiveProfile.name}
                className="h-36 w-32 shrink-0 rounded-2xl border-2 border-green-600/80 bg-slate-100 object-cover object-top shadow-md"
              />
              <div>
                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                  {seniorExecutiveProfile.tenure}
                </span>
                <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {seniorExecutiveProfile.name}
                </h3>
                <p className="text-sm font-semibold text-green-700">
                  {seniorExecutiveProfile.title}
                </p>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-600">
                  {seniorExecutiveProfile.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Hierarchy by Department */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {staffDepartments.map((dept) => {
            const style = accentStyles[dept.accent] || accentStyles.green;
            return (
              <div key={dept.id}>
                <div className={`rounded-2xl border p-5 ${style.headerBg}`}>
                  <div className="flex items-center gap-2.5">
                    <span className={`h-3 w-3 rounded-full ${style.dot}`} />
                    <h3 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                      {dept.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{dept.subtitle}</p>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {dept.members.map((member) => (
                    <article
                      key={`${dept.id}-${member.name}-${member.branch}`}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-green-300 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img
                              src="/images/team/staff-avatar.svg"
                              alt={member.name}
                              className="h-12 w-12 rounded-full border border-slate-200 object-cover"
                            />
                            <div>
                              <h4 className="font-display text-base font-bold text-slate-900">
                                {member.name}
                              </h4>
                              <p className="text-xs font-medium text-slate-500">{member.role}</p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 space-y-2 text-xs">
                          <div className="flex items-center gap-2 text-slate-700">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-green-600" />
                            <span className="font-semibold">{member.branch}</span>
                          </div>
                          <div className={`inline-flex items-start gap-1.5 rounded-lg px-2.5 py-1.5 font-semibold ${style.badge}`}>
                            <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                            <span>Best for: {member.bestFor}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
                        <a
                          href={buildTelUrl(member.phone)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-800"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span>{member.phone}</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(member.phone, member.whatsappMessage)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-green-600 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-green-700"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
