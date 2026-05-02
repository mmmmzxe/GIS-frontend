import { Skeleton } from "@/components/ui/skeleton";

interface ContentGridSkeletonProps {
  count: number;
  className?: string;
  itemClassName?: string;
  imageClassName?: string;
  bodyClassName?: string;
}

export default function ContentGridSkeleton({
  count,
  className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
  itemClassName = "rounded-xl overflow-hidden border border-[var(--gis-border)] bg-card",
  imageClassName = "h-48 w-full",
  bodyClassName = "p-6",
}: ContentGridSkeletonProps) {
  return (
    <div className={className}>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={itemClassName}>
          <Skeleton className={imageClassName} />
          <div className={bodyClassName}>
            <Skeleton className="h-6 w-3/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}