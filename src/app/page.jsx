import Image from "next/image";
import Link from "next/link";
import { profile, stats } from "@/data/content";

const Homepage = () => {
  return (
    <>
      <div className="flex flex-col lg:flex-row items-center px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 py-8 lg:min-h-[calc(100vh-6rem)]">
        {/* Image container */}
        <div className="lg:w-1/2 flex justify-center items-center">
          <Image
            src="/imane-profile.jpg"
            alt="Imane Arroub"
            className="object-cover aspect-square w-3/4 md:w-2/3 lg:w-full h-auto rounded-full shadow-xl"
            width={500}
            height={500}
            priority
          />
        </div>

        {/* Text container */}
        <div className="lg:w-1/2 flex flex-col gap-6 justify-center px-4 sm:px-8 md:px-12 mt-8 lg:mt-0">
          <h1 className="text-4xl font-bold text-center lg:text-left">
            {profile.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 text-center lg:text-left">{profile.subtitle}</p>
          <p className="text-sm text-left">{profile.intro}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="p-4 rounded-lg ring-1 ring-black dark:ring-white bg-black text-white dark:bg-white dark:text-black">
              Voir mes projets
            </Link>
            <a href={profile.cv} download className="p-4 rounded-lg ring-1 ring-black dark:ring-white">
              Télécharger mon CV
            </a>
            <a href="#contact" className="p-4 rounded-lg ring-1 ring-black dark:ring-white">
              Me contacter
            </a>
          </div>
        </div>
      </div>

      {/* Chiffres clés */}
      <section className="px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 dark:ring-white/10 p-6 text-center">
              <div className="text-3xl font-bold">{s.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">Disponible pour de nouvelles opportunités.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={`mailto:${profile.email}`} className="p-4 rounded-lg ring-1 ring-black dark:ring-white bg-black text-white dark:bg-white dark:text-black">
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="p-4 rounded-lg ring-1 ring-black dark:ring-white">
            GitHub
          </a>
          {profile.linkedin !== "#" && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 rounded-lg ring-1 ring-black dark:ring-white">
              LinkedIn
            </a>
          )}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">{profile.location}</p>
      </section>
    </>
  );
};

export default Homepage;
