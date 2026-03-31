function SkeletonLine({ className = "" }) {
  return <div className={`skeleton shimmer h-3 rounded-md ${className}`} />;
}

export default function Loader({ label = "Memuat data jadwal…" }) {
  return (
    // Skeleton loading: tampil seperti layout agar tidak terasa "kosong"
    <div className="animate-fade-in" role="status" aria-live="polite">
      <p className="mb-4 text-sm text-(--text-muted)">{label}</p>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface rounded-2xl p-6">
          <SkeletonLine className="mb-4 w-32" />
          <SkeletonLine className="mb-3 h-10 w-44" />
          <SkeletonLine className="mb-6 w-60" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <SkeletonLine className="mb-2 w-24" />
              <SkeletonLine className="h-8 w-28" />
            </div>
            <div>
              <SkeletonLine className="mb-2 w-24" />
              <SkeletonLine className="h-8 w-28" />
            </div>
          </div>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <SkeletonLine className="mb-4 w-28" />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className="rounded-xl border border-(--border) p-4">
                <SkeletonLine className="mb-2 w-16" />
                <SkeletonLine className="h-6 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card-surface mt-6 rounded-2xl p-5">
        <SkeletonLine className="mb-4 w-32" />
        <div className="space-y-2">
          {Array.from({ length: 7 }).map((_, idx) => (
            <div key={idx} className="skeleton shimmer h-8 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}
