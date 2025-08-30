// app/explore-library/page.jsx
import Header from "@/components/Header";
import FilterTrigger from "@/components/FilterTrigger";
import ResultsServer from "./results-server";
import { loadLessons } from "@/lib/loadLessons";
import { buildFacets } from "@/lib/loadLessons";

export const metadata = {
  title: "Explore Lessn Library",
  description: "Search and filter lessons by subject, grade, and topic.",
};

export default async function ExploreLibraryPage({ searchParams }) {
  // Read URL → server filters
  const q = (searchParams.q || "").trim();

  const subjects = Array.isArray(searchParams.subject)
    ? searchParams.subject
    : searchParams.subject ? [searchParams.subject] : [];

  const grades = Array.isArray(searchParams.grade)
    ? searchParams.grade
    : searchParams.grade ? [searchParams.grade] : [];

  const topic = searchParams.topic || "";
  const subtopic = searchParams.subtopic || "";
  const page = Number(searchParams.page || 1) || 1;

  // Load CSV and build facets on the server
  const rows = await loadLessons();
  const facets = buildFacets(rows);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white py-16 px-4">
        <div className="max-w-[1366px] mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
            Explore Lessn Library
          </h1>

          {/* ONE button only: opens popup; gets facets for counts */}
          <FilterTrigger
            defaults={{ q, subjects, grades, topic, subtopic }}
            facets={facets}
            basePath="/explore-library"
          />

          {/* Server-rendered results */}
          <ResultsServer
            allRows={rows}
            q={q}
            subjects={subjects}
            grades={grades}
            topic={topic}
            subtopic={subtopic}
            page={page}
          />
        </div>
      </main>
    </>
  );
}
