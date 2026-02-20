"use client";

const SECTIONS = [
  { id: "getting-started", label: "1. Getting started & account" },
  { id: "personal-household", label: "2. Personal & household" },
  { id: "income", label: "3. Income" },
  { id: "deductions", label: "4. Deductions" },
  { id: "credits", label: "5. Tax credits" },
  { id: "less-common", label: "6. Less common situations" },
  { id: "state-file", label: "7. State & filing" },
  { id: "how-to", label: "How to do it" },
  { id: "share-republish", label: "Share or republish" },
];

export function MobileSectionNav() {
  return (
    <div className="sticky top-0 z-40 border-b border-violet-200/60 bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
      <label htmlFor="section-jump" className="sr-only">
        Jump to section
      </label>
      <select
        id="section-jump"
        className="w-full rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-900"
        onChange={(e) => {
          const id = e.target.value;
          if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <option value="">Jump to section…</option>
        {SECTIONS.map(({ id, label }) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
