"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "getting-started", label: "Getting started & account" },
  { id: "personal-household", label: "Personal & household" },
  { id: "income", label: "Income" },
  { id: "deductions", label: "Deductions" },
  { id: "credits", label: "Tax credits" },
  { id: "less-common", label: "Less common situations" },
  { id: "state-file", label: "State & filing" },
  { id: "how-to", label: "How to do it" },
  { id: "share-republish", label: "Share or republish" },
] as const;

export function NavSidebar() {
  const [activeId, setActiveId] = useState<string | null>(SECTIONS[0].id);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const opts: IntersectionObserverInit = {
      rootMargin: "-80px 0px -60% 0px",
      threshold: 0,
    };
    const onIntersect: IntersectionObserverCallback = (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          setActiveId(e.target.id);
          break;
        }
      }
    };
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) {
        const ob = new IntersectionObserver(onIntersect, opts);
        ob.observe(el);
        observers.push(ob);
      }
    }
    return () => observers.forEach((ob) => ob.disconnect());
  }, []);

  return (
    <nav
      className="flex h-full max-h-[calc(100vh-2rem)] w-56 shrink-0 flex-col overflow-y-auto rounded-xl border border-violet-200/60 bg-gradient-to-b from-violet-50 to-indigo-50/80 py-4 shadow-lg"
      aria-label="Page sections"
    >
      <div className="sticky top-0 z-10 border-b border-violet-200/60 bg-violet-100/90 px-4 py-3 backdrop-blur-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-violet-700">
          On this page
        </span>
      </div>
      <ul className="flex flex-col gap-0.5 px-2 py-3">
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`block rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                activeId === id
                  ? "bg-violet-500 text-white shadow-md"
                  : "text-violet-800 hover:bg-violet-200/70 hover:text-violet-900"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
