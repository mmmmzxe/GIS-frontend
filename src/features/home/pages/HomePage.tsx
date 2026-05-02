import { lazy, Suspense } from "react";
import { useHomeContent } from "@/features/home/api/useHomeContent";
import {
  HomeAboutSkeleton,
  HomeClientsSkeleton,
  HomeCtaSkeleton,
  HomeNumbersSkeleton,
  HomeProjectsSkeleton,
  HomeServicesSkeleton,
} from "@/features/home/components/HomeSectionSkeletons";
import HeroSection from "@/features/home/components/HeroSection";
import TickerStrip from "@/features/home/components/TickerStrip";

const ServicesSection       = lazy(() => import("@/features/home/components/ServicesSection"));
const NumbersBand           = lazy(() => import("@/features/home/components/NumbersBand"));
const AboutTeaserSection    = lazy(() => import("@/features/home/components/AboutTeaserSection"));
const ProjectsShowcaseSection = lazy(() => import("@/features/home/components/ProjectsShowcaseSection"));
const ReelsSection          = lazy(() => import("@/features/home/components/ReelsSection"));
const ClientsMarqueeSection = lazy(() => import("@/features/home/components/ClientsMarqueeSection"));
const CallToActionSection   = lazy(() => import("@/features/home/components/CallToActionSection"));

export default function HomePage() {
  const { featuredProjects, clients, isLoadingProjects, isLoadingClients } = useHomeContent();

  return (
    <div className="flex flex-col w-full bg-[var(--gis-bg)] overflow-hidden">
      <HeroSection />
      <TickerStrip />

      <Suspense fallback={<HomeServicesSkeleton />}>
        <ServicesSection />
      </Suspense>

      <Suspense fallback={<HomeNumbersSkeleton />}>
        <NumbersBand />
      </Suspense>

      <Suspense fallback={<HomeAboutSkeleton />}>
        <AboutTeaserSection />
      </Suspense>

      {/* Reels / Case Videos */}
      <Suspense fallback={<div className="h-[600px] border-y border-[var(--gis-border)] bg-[var(--gis-surface)]" />}>
        <ReelsSection />
      </Suspense>

      {featuredProjects.length > 0 || isLoadingProjects ? (
        <Suspense fallback={<HomeProjectsSkeleton />}>
          <ProjectsShowcaseSection projects={featuredProjects} />
        </Suspense>
      ) : null}

      {clients.length > 0 || isLoadingClients ? (
        <Suspense fallback={<HomeClientsSkeleton />}>
          <ClientsMarqueeSection clients={clients} />
        </Suspense>
      ) : null}

      <Suspense fallback={<HomeCtaSkeleton />}>
        <CallToActionSection />
      </Suspense>
    </div>
  );
}