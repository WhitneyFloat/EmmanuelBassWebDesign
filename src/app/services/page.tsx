import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Emmanuel Bass Web Design",
};

const services = [
  {
    title: "Web Design",
    body: "Custom, responsive designs tailored to your brand and audience.",
  },
  {
    title: "Web Development",
    body: "Modern, fast, and maintainable sites built with current best practices.",
  },
  {
    title: "E-Commerce",
    body: "Online stores that make it easy for customers to browse and buy.",
  },
  {
    title: "Maintenance & Support",
    body: "Ongoing updates, fixes, and improvements after launch.",
  },
];

export default function Services() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Services</h1>
      <p className="mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
        Everything you need to get online and grow, from a single landing
        page to a full custom site.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-lg border border-black/10 p-6 dark:border-white/10"
          >
            <h2 className="text-lg font-semibold">{service.title}</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {service.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
