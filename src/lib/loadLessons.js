// lib/loadLessons.js
import { promises as fs } from "fs";
import path from "path";
import { parse } from "csv-parse/sync";

// normalize "Pre-k" → "Pre-K" for facet consistency
const normGrade = (g) => (g || "").replace(/^pre-k$/i, "Pre-K");

export async function loadLessons() {
  const file = path.join(process.cwd(), "data", "trial1.csv");
  const csv = await fs.readFile(file, "utf8");
  const rows = parse(csv, { columns: true, skip_empty_lines: true });

  return rows.map((r) => ({
    id: Number(r.id),
    title: r.name,
    grade: normGrade(r.grade),
    subject: r.subject,
    topic: r.topic,
    subtopic: r.sub_topic,
    thumbnail: r.thumbnail,
    thumbnailAlt: r.thumbnail_alt_text,
    viewLink: r.presentation_view_link,
    rating: Number(r.rating || 0),
  }));
}

export function buildFacets(list) {
  const subjects = new Map();
  const grades = new Map();
  const topics = new Map();

  for (const r of list) {
    if (r.subject) subjects.set(r.subject, (subjects.get(r.subject) || 0) + 1);
    if (r.grade) grades.set(r.grade, (grades.get(r.grade) || 0) + 1);
    if (r.topic) topics.set(r.topic, (topics.get(r.topic) || 0) + 1);
  }

  const sortDesc = (a, b) => b.count - a.count || a.name.localeCompare(b.name);
  const toArr = (m) => [...m.entries()].map(([name, count]) => ({ name, count })).sort(sortDesc);

  return {
    subjects: toArr(subjects),
    grades: toArr(grades),
    topics: toArr(topics),
  };
}
