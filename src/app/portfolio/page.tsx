import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Emmanuel Bass Web Design",
};

const projects = [
  { name: "Project One", description: "Add a short description of this project." },
  { name: "Project Two", description: "Add a short description of this project." },
  { name: "Project Three", description: "Add a short description of this project." },
];

export default function Portfolio() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Portfolio</h1>
      <p className="mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
        A selection of recent work. Replace these placeholders with real
        projects and screenshots.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.name}
            className="rounded-lg border border-black/10 p-6 dark:border-white/10"
          >
            <div className="mb-4 h-32 rounded-md bg-zinc-100 dark:bg-zinc-900" />
            <h2 className="text-lg font-semibold">{project.name}</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
