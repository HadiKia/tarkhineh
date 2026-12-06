function SkeletonBlock({ className }: { className: string }) {
  return <div aria-hidden="true" className={`animate-pulse bg-gray-2 ${className}`} />;
}

function SummarySectionSkeleton() {
  return (
    <section aria-hidden="true">
      <SkeletonBlock className="mb-3 h-5 w-28 rounded" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-lg border border-gray-3 bg-white p-4"
          >
            <SkeletonBlock className="size-10 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1 space-y-1 ">
              <SkeletonBlock className="h-4 w-16 rounded" />
              <SkeletonBlock className="h-5 lg:h-6 w-10 rounded" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function OrderStatusSectionSkeleton() {
  return (
    <section aria-hidden="true">
      <div className="mb-3 flex items-center justify-between gap-3">
        <SkeletonBlock className="h-5 w-32 rounded" />
        <SkeletonBlock className="h-5 w-20 rounded" />
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="grid place-items-center rounded-lg border border-gray-3 bg-white p-4"
          >
            <SkeletonBlock className="mb-3 size-6 rounded-full lg:size-7" />
            <SkeletonBlock className="mb-2 h-4 w-24 rounded" />
            <SkeletonBlock className="h-5 w-10 rounded" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function AdminDashboardSkeleton() {
  return (
    <div className="space-y-6 lg:space-y-8">
      <SummarySectionSkeleton />
      <OrderStatusSectionSkeleton />
    </div>
  );
}
