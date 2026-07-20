import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="flex flex-col items-start gap-6 py-24">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Websites that make your business look as good as it is.
        </h1>
        <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          Emmanuel Bass Web Design builds fast, modern, custom websites for
          small businesses and individuals — from first concept to launch.
        </p>
        <Link
          href="/contact"
          className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
        >
          Start a project
        </Link>
      </section>

      <section className="grid gap-8 border-t border-black/10 py-16 dark:border-white/10 sm:grid-cols-3">
        {[
          {
            title: "Custom Design",
            body: "No templates. Every site is designed around your brand and goals.",
          },
          {
            title: "Built to Perform",
            body: "Fast, responsive, and optimized for search from day one.",
          },
          {
            title: "Ongoing Support",
            body: "Updates and maintenance so your site keeps working for you.",
          },
        ].map((item) => (
          <div key={item.title} className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
