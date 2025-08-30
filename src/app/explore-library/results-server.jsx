// app/explore-library/results-server.jsx
function applyFilters(rows, { q, subjects, grades, topic, subtopic }) {
  const qlo = (q || "").toLowerCase();
  const subSet = new Set((subjects || []).map((s) => s.trim()));
  const grdSet = new Set((grades || []).map((g) => g.trim()));

  return rows.filter((r) => {
    if (q && !(`${r.title} ${r.subject} ${r.topic} ${r.subtopic}`.toLowerCase().includes(qlo))) return false;
    if (subSet.size && !subSet.has(r.subject)) return false;
    if (grdSet.size && !grdSet.has(r.grade)) return false;
    if (topic && r.topic !== topic) return false;
    if (subtopic && r.subtopic !== subtopic) return false;
    return true;
  });
}

export default async function ResultsServer(props) {
  const { allRows, ...filters } = props;
  const filtered = applyFilters(allRows, filters);

  if (!filtered.length) {
    return <p className="mt-10 text-center text-gray-600">No results found. Try adjusting your filters.</p>;
  }

  return (
    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((item) => (
        <article key={item.id} className="border rounded-xl p-4 shadow-sm">
          <div className="flex gap-3">
            {item.thumbnail ? (
              <img src={item.thumbnail} alt={item.thumbnailAlt || item.title} className="w-20 h-20 object-cover rounded" />
            ) : null}
            <div>
              <h3 className="font-semibold leading-snug">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-1">
                {item.subject} · {item.grade}
              </p>
              <p className="text-sm mt-1">
                {item.topic}{item.subtopic ? ` — ${item.subtopic}` : ""}
              </p>
              {item.viewLink ? (
                <a href={item.viewLink} target="_blank" rel="noopener noreferrer" className="text-purple-700 text-sm mt-2 inline-block">
                  Preview
                </a>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
