export default function ProductCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white">
      <div className="h-48 bg-[#EEECE8]" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-3/4 rounded bg-[#EEECE8]" />
        <div className="h-4 w-1/3 rounded bg-[#EEECE8]" />
        <div className="h-9 rounded-lg bg-[#EEECE8]" />
      </div>
    </div>
  );
}


