import { skillGroups, experience, education, languages } from "@/data/content";

export const metadata = { title: "Compétences — Imane Arroub" };

export default function SkillsPage() {
  return (
    <div className="px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 py-12">
      <h1 className="text-5xl font-bold text-center mb-12">Compétences</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map((g) => (
          <section key={g.title} className="rounded-2xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 dark:ring-white/10 p-6">
            <h2 className="text-xl font-bold mb-4">{g.title}</h2>
            <div className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <span key={i} className="rounded-full bg-blue-50 dark:bg-gray-700 ring-1 ring-black/10 dark:ring-white/20 text-sm px-3 py-1">
                  {i}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <h2 className="text-3xl font-bold mt-16 mb-6">Expérience</h2>
      <div className="space-y-4">
        {experience.map((e) => (
          <div key={e.role + e.period} className="rounded-2xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 dark:ring-white/10 p-6">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <h3 className="text-lg font-bold">{e.role}</h3>
              <span className="text-sm text-gray-500 dark:text-gray-400">{e.period}</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300">{e.org}</p>
            {e.note && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{e.note}</p>}
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-bold mt-16 mb-6">Formation</h2>
      <div className="space-y-4">
        {education.map((e) => (
          <div key={e.title} className="rounded-2xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 dark:ring-white/10 p-6">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <h3 className="text-lg font-bold">{e.title}</h3>
              <span className="text-sm text-gray-500 dark:text-gray-400">{e.period}</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300">{e.place}</p>
            {e.note && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{e.note}</p>}
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-bold mt-16 mb-6">Langues</h2>
      <div className="flex flex-wrap gap-2 pb-12">
        {languages.map((l) => (
          <span key={l} className="rounded-full bg-black text-white dark:bg-white dark:text-black text-sm px-4 py-2">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}
