// components/FilterBar.jsx
"use client";

import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

// Lazy-load popup on demand
const FilterPopup = dynamic(() => import("@/components/FilterPopup"), { ssr: false });

export default function FilterTrigger({ defaults = {}, facets, basePath = "/explore-library" }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [q, setQ] = useState(defaults.q || "");
  const [open, setOpen] = useState(false);

  // Pre-build label lists with counts (e.g., "Math (3110)")
  const subjectOptions = useMemo(
    () => (facets?.subjects || []).map(({ name, count }) => ({ label: `${name} (${count})`, value: name })),
    [facets?.subjects]
  );
  const gradeOptions = useMemo(
    () => (facets?.grades || []).map(({ name, count }) => ({ label: `${name} (${count})`, value: name })),
    [facets?.grades]
  );
  const topicOptions = useMemo(
    () => (facets?.topics || []).map(({ name }) => name),
    [facets?.topics]
  );

  const submitSearch = (e) => {
    e?.preventDefault?.();
    const params = new URLSearchParams(searchParams.toString());
    q ? params.set("q", q) : params.delete("q");
    params.delete("page");
    router.push(`${basePath}?${params.toString()}`);
  };

  const onApply = ({ subjects, grades, topic, subtopic }) => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("subject");
    (subjects || []).forEach((s) => params.append("subject", s));

    params.delete("grade");
    (grades || []).forEach((g) => params.append("grade", g));

    topic ? params.set("topic", topic) : params.delete("topic");
    subtopic ? params.set("subtopic", subtopic) : params.delete("subtopic");

    params.delete("page");
    router.push(`${basePath}?${params.toString()}`);
    setOpen(false);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <form onSubmit={submitSearch} className="flex items-center gap-3 w-full sm:w-auto">
        <input
          type="search"
          placeholder="Search in Library"
          className="w-[90%] sm:w-[320px] md:w-[360px] lg:w-[420px] xl:w-[480px] py-3 px-4 border-2 border-purple-600 rounded-full focus:outline-none placeholder-gray-500"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button
          type="submit"
          className="px-8 py-3 border-2 border-purple-600 text-purple-600 rounded-full hover:bg-purple-600 hover:text-white transition-colors"
        >
          Search
        </button>
      </form>

      {/* ONE button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="px-8 py-3 border-2 border-purple-600 text-purple-600 rounded-full hover:bg-purple-600 hover:text-white transition-colors"
      >
        Filters
      </button>

      {open && (
        <FilterPopup
          isOpen={open}
          onClose={() => setOpen(false)}
          defaults={defaults}
          onApply={onApply}
          // pass options with counts so the popup can show labels like "Math (3110)"
          options={{
            subjects: subjectOptions,  // [{label:"Math (3110)", value:"Math"}, ...]
            grades: gradeOptions,      // [{label:"First grade (267)", value:"First grade"}, ...]
            topics: topicOptions,      // ["Algebra", "Geometry", ...]
          }}
        />
      )}
    </div>
  );
}
