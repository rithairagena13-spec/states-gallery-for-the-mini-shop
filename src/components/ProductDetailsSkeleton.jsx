export default function ProductDetailsSkeleton() {
  return (
    <div className="animate-pulse space-y-6 rounded-2xl bg-white p-6">
      <div className="h-72 rounded-xl bg-[#EEECE8]" />
      <div className="h-6 w-2/3 rounded bg-[#EEECE8]" />
      <div className="h-4 w-1/3 rounded bg-[#EEECE8]" />
      <div className="space-y-2">
        <div className="h-3 rounded bg-[#EEECE8]" />
        <div className="h-3 w-5/6 rounded bg-[#EEECE8]" />
        <div className="h-3 w-4/6 rounded bg-[#EEECE8]" />
      </div>
      <div className="h-10 w-36 rounded-lg bg-[#EEECE8]" />
    </div>
  );
}


