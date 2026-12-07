export default function ProductDetailsSkeleton() {
  return (
    <div className="grid animate-pulse gap-6 md:grid-cols-2">
      <div className="h-64 rounded-xl bg-[#E7E5E4]" />
      <div className="space-y-5">
        <div className="h-4 w-1/3 rounded bg-[#E7E5E4]" />
        <div className="h-7 w-3/4 rounded bg-[#E7E5E4]" />
        <div className="h-4 rounded bg-[#E7E5E4]" />
        <div className="h-4 w-5/6 rounded bg-[#E7E5E4]" />
        <div className="h-8 w-1/3 rounded bg-[#E7E5E4]" />
        <div className="h-11 w-36 rounded bg-[#E7E5E4]" />
      </div>
    </div>
  );
}
