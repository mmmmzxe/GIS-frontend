import { Skeleton } from "@/components/ui/skeleton";

export function HomeServicesSkeleton() {
  return (
    <section className="py-32 max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 w-full">
      <div className="mb-20 space-y-6">
        <Skeleton className="h-4 w-32" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-4 max-w-2xl w-full">
            <Skeleton className="h-14 md:h-20 w-full max-w-xl" />
            <Skeleton className="h-14 md:h-20 w-2/3" />
          </div>
          <Skeleton className="h-5 w-28" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[var(--gis-border)]">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="bg-[var(--gis-surface)] aspect-[4/3] p-8 flex flex-col justify-end gap-4">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-full max-w-sm" />
            <Skeleton className="h-4 w-5/6 max-w-sm" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomeNumbersSkeleton() {
  return (
    <section className="py-24 px-8 md:px-16 lg:px-24">
      <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="bg-[var(--gis-surface)] border border-[var(--gis-border)] rounded-sm p-8 space-y-4">
            <Skeleton className="h-12 w-20" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomeAboutSkeleton() {
  return (
    <section className="py-32 max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <Skeleton className="aspect-[4/5] w-full rounded-sm" />
          <Skeleton className="absolute -bottom-6 -right-6 h-24 w-28" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-14 md:h-16 w-full max-w-xl" />
          <Skeleton className="h-14 md:h-16 w-4/5" />
          <Skeleton className="h-5 w-full max-w-lg" />
          <Skeleton className="h-5 w-full max-w-md" />
          <div className="space-y-4 pt-2">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="flex items-center gap-4">
                <Skeleton className="h-2 w-2 rounded-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
          <Skeleton className="h-5 w-32 mt-4" />
        </div>
      </div>
    </section>
  );
}

export function HomeProjectsSkeleton() {
  return (
    <section className="py-32 bg-[var(--gis-surface)] border-y border-[var(--gis-border)]">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 w-full">
        <div className="mb-20 space-y-6">
          <Skeleton className="h-4 w-32" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-4 w-full">
              <Skeleton className="h-14 md:h-20 w-full max-w-xl" />
              <Skeleton className="h-14 md:h-20 w-3/5" />
            </div>
            <Skeleton className="h-5 w-28" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--gis-border)]">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="bg-[var(--gis-bg)] aspect-[3/4] p-8 flex flex-col justify-end gap-4">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-9 w-3/4" />
              <Skeleton className="h-4 w-32" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeClientsSkeleton() {
  return (
    <section className="py-24">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 w-full mb-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-48" />
        </div>
      </div>

      <div className="px-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-20 w-full rounded-sm" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeCtaSkeleton() {
  return (
    <section className="relative overflow-hidden bg-[var(--gis-gold)] py-32">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 lg:px-24 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl w-full space-y-6">
            <Skeleton className="h-14 md:h-20 w-full max-w-xl bg-[var(--gis-bg)]/25" />
            <Skeleton className="h-14 md:h-20 w-3/4 bg-[var(--gis-bg)]/25" />
            <Skeleton className="h-5 w-full max-w-lg bg-[var(--gis-bg)]/20" />
            <Skeleton className="h-5 w-5/6 max-w-md bg-[var(--gis-bg)]/20" />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0 w-full sm:w-auto">
            <Skeleton className="h-14 w-full sm:w-44 bg-[var(--gis-bg)]/25" />
            <Skeleton className="h-14 w-full sm:w-44 bg-[var(--gis-bg)]/20" />
          </div>
        </div>
      </div>
    </section>
  );
}