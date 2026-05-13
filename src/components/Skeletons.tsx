export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-product bg-stone-200 mb-4" />
      <div className="space-y-2">
        <div className="h-2 bg-stone-200 rounded w-16" />
        <div className="h-3 bg-stone-200 rounded w-3/4" />
        <div className="h-3 bg-stone-200 rounded w-1/4" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="max-w-screen-xl mx-auto px-6 lg:px-10 pt-24 pb-16 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-product bg-stone-200" />
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-product bg-stone-200" />
            ))}
          </div>
        </div>
        {/* Info */}
        <div className="space-y-6 lg:pt-4">
          <div className="h-3 bg-stone-200 rounded w-20" />
          <div className="h-10 bg-stone-200 rounded w-3/4" />
          <div className="h-6 bg-stone-200 rounded w-24" />
          <div className="space-y-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-3 bg-stone-200 rounded w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
