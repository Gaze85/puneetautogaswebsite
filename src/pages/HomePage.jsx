import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import NoticesTicker from '../components/home/NoticesTicker';
import MilestoneStrip from '../components/home/MilestoneStrip';
import SavingsCalculator from '../components/home/SavingsCalculator';
import FeaturedServices from '../components/home/FeaturedServices';
import BeforeAfterPreview from '../components/home/BeforeAfterPreview';
import ReviewsCarousel from '../components/home/ReviewsCarousel';
import FaqAccordion from '../components/home/FaqAccordion';
import GroupLegacySection from '../components/home/GroupLegacySection';
import BranchDirectorySection from '../components/branches/BranchDirectorySection';
import SectionHeading from '../components/common/SectionHeading';
import RevealOnScroll from '../components/common/RevealOnScroll';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NoticesTicker />
      <MilestoneStrip />

      <RevealOnScroll>
        <SavingsCalculator />
      </RevealOnScroll>

      <RevealOnScroll>
        <FeaturedServices />
      </RevealOnScroll>

      <RevealOnScroll>
        <GroupLegacySection />
      </RevealOnScroll>

      {/* Branches Preview & Interactive Filter */}
      <RevealOnScroll>
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="6 Active Locations"
                title="Visit Our Branches Across Lucknow"
                subtitle="Filter by CNG & Hydrotesting, EV Showroom, Branded Tyres, or Exide Batteries to reach the nearest specialist."
              />
              <Link
                to="/branches"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800"
              >
                <span>Full Branches Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <BranchDirectorySection />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <BeforeAfterPreview />
      </RevealOnScroll>

      <RevealOnScroll>
        <ReviewsCarousel />
      </RevealOnScroll>

      <RevealOnScroll>
        <FaqAccordion />
      </RevealOnScroll>
    </>
  );
}
