import { Link } from 'react-router-dom';
import {
  Award,
  Building2,
  CheckCircle2,
  TrendingUp,
  Handshake,
  ShieldCheck,
  HeartHandshake,
  Newspaper,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import {
  companyVision,
  employeeFacilities,
  groupCompanies,
  groupOverview,
  growthPhases,
  historicalAwards,
  institutionalClients,
} from '../data/aboutGroup';
import { coDirectorProfile, ownerProfile, seniorExecutiveProfile } from '../data/team';
import SectionHeading from '../components/common/SectionHeading';

export default function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-slate-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow={groupOverview.tagline}
            title={groupOverview.groupTitle}
            subtitle={groupOverview.intro}
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {groupOverview.growthSummary.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-800 bg-slate-800/60 p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-green-400">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-white">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Group Leadership"
            title="Directors Driving Puneet Auto Gas Pvt. Ltd."
            subtitle={`Registered Office: ${groupOverview.registeredOffice}`}
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-8 lg:col-span-7">
              <div className="flex flex-col items-start gap-4">
                <img
                  src={ownerProfile.photo}
                  alt={ownerProfile.name}
                  className="h-40 w-36 rounded-2xl border-2 border-amber-500/80 bg-white object-cover object-top shadow-lg"
                />
                <div>
                  <span className="inline-block rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">
                    {ownerProfile.tenure}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                    {ownerProfile.name}
                  </h3>
                  <p className="text-sm font-semibold text-green-400">{ownerProfile.title}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{ownerProfile.bio}</p>
              <blockquote className="mt-4 rounded-xl border border-slate-700 bg-slate-800/70 p-4 text-xs italic leading-relaxed text-slate-200 sm:text-sm">
                {ownerProfile.message}
              </blockquote>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                  {coDirectorProfile.tenure}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                  {coDirectorProfile.name}
                </h3>
                <p className="text-sm font-semibold text-green-700">{coDirectorProfile.title}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {coDirectorProfile.bio}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
                  <Newspaper className="h-4 w-4 text-amber-600" />
                  <span>{groupOverview.pressHighlight.source}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-amber-950">
                  {groupOverview.pressHighlight.text}
                </p>
              </div>
            </div>
          </div>

          {/* Senior Executive Manager — Under R.S. Jaiswal */}
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <img
                src={seniorExecutiveProfile.photo}
                alt={seniorExecutiveProfile.name}
                className="h-36 w-32 shrink-0 rounded-2xl border-2 border-green-600/80 bg-slate-100 object-cover object-top shadow-md"
              />
              <div>
                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                  {seniorExecutiveProfile.tenure}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                  {seniorExecutiveProfile.name}
                </h3>
                <p className="text-sm font-semibold text-green-700">
                  {seniorExecutiveProfile.title}
                </p>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
                  {seniorExecutiveProfile.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Growth Phases */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="20+ Year Milestone Timeline"
            title="From ₹56,000 in 1998 to ₹13.65 Crore+ Group Turnover"
            subtitle="Documented entrepreneurial growth across four strategic phases (1998–2018+) as featured in entrepreneurship case studies."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {growthPhases.map((item) => (
              <article
                key={item.phase}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                    {item.phase}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>{item.turnover}</span>
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Group Companies */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Group Structure"
            title="6 Enterprises Under Puneet — The Group of Companies"
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {groupCompanies.map((company) => (
              <article
                key={company.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Building2 className="h-6 w-6 text-green-600" />
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200">
                      {company.incorporated}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {company.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{company.focus}</p>
                </div>
                {company.share2018 && (
                  <p className="mt-4 border-t border-slate-200 pt-3 text-xs font-bold text-green-700">
                    2018 Group Share: {company.share2018}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Clients & Awards */}
      <section className="bg-slate-900 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Institutional Clients */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-green-400">
                <Handshake className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Institutional Fleet Partnerships
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold">
                Trusted by Major Institutions &amp; Fleets
              </h2>
              <div className="mt-6 space-y-3">
                {institutionalClients.map((client) => (
                  <div
                    key={client.organization}
                    className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-base font-bold text-white">
                        {client.organization}
                      </p>
                      <span className="rounded-full bg-green-500/20 px-2.5 py-0.5 text-xs font-bold text-green-300">
                        {client.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{client.achievement}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards & Certifications */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-amber-400">
                <Award className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Awards &amp; Technical Certifications
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold">
                Recognized Safety, Quality &amp; Tax Compliance
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {historicalAwards.map((award) => (
                  <div
                    key={award.title}
                    className="rounded-2xl border border-slate-800 bg-slate-800/50 p-4"
                  >
                    <span className="inline-block rounded bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                      {award.year}
                    </span>
                    <h3 className="mt-2 font-display text-sm font-bold text-white">
                      {award.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-semibold text-green-400">
                      {award.issuer}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{award.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Employee Welfare */}
      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 text-green-700">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">7.5 Vision</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
              Our Guiding Company Vision
            </h3>
            <ul className="mt-5 space-y-3">
              {companyVision.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-amber-700">
                <HeartHandshake className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  People-First Culture
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                Workplace Safety &amp; Employee Facilities
              </h3>
              <ul className="mt-5 space-y-3">
                {employeeFacilities.map((facility) => (
                  <li key={facility} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{facility}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              <Link
                to="/branches"
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-xs font-bold text-white hover:bg-green-700"
              >
                <MapPin className="h-4 w-4" />
                <span>Explore All 6 Branches</span>
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                <span>Department Staff Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
