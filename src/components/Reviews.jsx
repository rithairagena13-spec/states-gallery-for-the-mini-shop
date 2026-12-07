import { useState } from "react";

export default function Reviews() {
  const [crash, setCrash] = useState(false);

  if (crash) {
    throw new Error("boom");
  }

  return (
    <section className="mt-10 rounded-2xl border border-[#E7E5E4] bg-white p-6">
      <h2 className="text-xl font-bold text-[#292524]">
        Customer Reviews
      </h2>

      <p className="mt-2 text-sm text-[#78716C]">
        Our customers love exploring the catalogue.
      </p>

      <label className="mt-5 flex items-center gap-3 text-sm text-[#292524]">
        <input
          type="checkbox"
          checked={crash}
          onChange={() => setCrash(true)}
        />
        Simulate Reviews error
      </label>
    </section>
  );
}
