import { cn } from "@/lib/utils"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

// Course Card Skeleton for Grid View
export function CourseCardSkeleton() {
  return (
    <div className="bg-gradient-to-br from-card via-card to-card/80 border-2 border-border rounded-3xl overflow-hidden">
      {/* Image Skeleton */}
      <Skeleton className="aspect-[16/9] w-full" />

      {/* Content Skeleton */}
      <div className="p-6 lg:p-8 space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-8 w-1/2" />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>

        {/* Stats */}
        <div className="flex gap-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Price Section */}
        <div className="pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
    </div>
  )
}

// List View Skeleton
export function CourseListSkeleton() {
  return (
    <div className="flex flex-col lg:flex-row bg-gradient-to-r from-card via-card/95 to-card/90 border-2 border-border rounded-2xl overflow-hidden">
      {/* Image Side */}
      <Skeleton className="lg:w-[360px] aspect-[16/9] lg:aspect-auto lg:h-[260px]" />

      {/* Content Side */}
      <div className="flex-1 p-6 lg:p-8 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-8 w-1/2" />
        </div>

        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>

        <div className="flex gap-6">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-28" />
        </div>

        <div className="pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
      </div>
    </div>
  )
}

// Compact View Skeleton
export function CourseCompactSkeleton() {
  return (
    <div className="bg-card border-2 border-border rounded-2xl overflow-hidden">
      <Skeleton className="aspect-[4/3] w-full" />

      <div className="p-5 space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-2/3" />
        </div>

        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>

        <div className="pt-4 border-t border-border">
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
    </div>
  )
}

// Grid of Skeletons
export function CourseGridSkeleton({
  viewMode = "grid",
  count = 4
}: {
  viewMode?: "grid" | "list" | "compact"
  count?: number
}) {
  const SkeletonComponent =
    viewMode === "grid" ? CourseCardSkeleton :
      viewMode === "list" ? CourseListSkeleton :
        CourseCompactSkeleton

  const gridClass =
    viewMode === "grid" ? "grid md:grid-cols-2 gap-6 lg:gap-8" :
      viewMode === "list" ? "space-y-6" :
        "grid sm:grid-cols-2 lg:grid-cols-3 gap-6"

  return (
    <div className={gridClass}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonComponent key={i} />
      ))}
    </div>
  )
}
