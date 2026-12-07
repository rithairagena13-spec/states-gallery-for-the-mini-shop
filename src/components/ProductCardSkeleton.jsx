export default function ProductCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-[#E8D9D5] bg-white">
      <div className="h-48 bg-[#EDE4DF]" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-3/4 rounded bg-[#EDE4DF]" />
        <div className="h-4 w-1/3 rounded bg-[#EDE4DF]" />
        <div className="h-9 rounded-lg bg-[#EDE4DF]" />
      </div>
    </div>
  );
}
