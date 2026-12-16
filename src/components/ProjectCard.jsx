export default function ProjectCard({ project }) {
  return (
    <article className="rounded-2xl bg-white shadow-lg ring-1 ring-black/5 p-6 sm:p-8 flex flex-col gap-4">
      <div>
        <p className="text-xs uppercase tracking-wide text-gray-500">{project.context}</p>
        <h3 className="text-2xl font-bold mt-1">{project.title}</h3>
      </div>
      <p className="text-gray-700">{project.desc}</p>

      {project.metrics && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-xl bg-blue-50 p-4 text-center">
              <div className="text-2xl font-bold">{m.value}</div>
              <div className="text-xs text-gray-600 mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      )}

      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-800">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {project.tags.map((t) => (
          <span key={t} className="rounded-full bg-black text-white text-xs px-3 py-1">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}
