import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import { proProjects, personalProjects } from "@/data/content";

export const metadata = { title: "Projets — Imane Arroub" };

export default function ProjectsPage() {
  const [main, ...others] = proProjects;
  return (
    <div className="px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 py-12">
      <h1 className="text-5xl font-bold text-center">Projets</h1>
      <p className="text-center text-gray-600 dark:text-gray-300 mt-4 mb-12">
        Projets réalisés chez CDMA Solutions pour Cabek et ses clients, puis projets personnels.
      </p>

      <h2 className="text-3xl font-bold mb-6">Projets professionnels</h2>
      <div className="mb-8">
        <ProjectCard project={main} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {others.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      <h2 className="text-3xl font-bold mt-20 mb-6">Projets personnels</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
        {personalProjects.map((p) => (
          <div key={p.id} className="rounded-lg overflow-hidden shadow-lg bg-white dark:bg-gray-800">
            <Image src={p.image} alt={p.title} className="w-full h-auto object-cover" width={500} height={300} />
            <div className="p-4">
              <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
