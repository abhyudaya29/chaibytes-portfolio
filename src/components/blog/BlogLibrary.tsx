"use client";
import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { formatDate, Shelf, topicOf, type PostSummary } from "./Book";

const chip = (on: boolean) =>
  `h-9 whitespace-nowrap rounded-full border px-4 text-sm font-medium outline-none transition-colors duration-[180ms] focus-visible:ring-2 focus-visible:ring-accent-primary ${
    on ? "border-accent-primary bg-accent-primary text-bg-base" : "border-border-custom text-text-secondary hover:text-text-primary"
  }`;

export default function BlogLibrary({ posts }: { posts: PostSummary[] }) {
  const [topic, setTopic] = useState<string | null>(null);
  const [view, setView] = useState<"Shelves" | "List">("Shelves");
  const [query, setQuery] = useState("");

  const topics = [...new Set(posts.map(topicOf))];
  const q = query.trim().toLowerCase();
  const shown = posts.filter(
    (p) =>
      (!topic || topicOf(p) === topic) &&
      (!q || [p.title, p.description, ...p.tags].join(" ").toLowerCase().includes(q)),
  );
  const latestSlug = posts[0]?.slug;

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex h-11 w-full items-center gap-3 rounded-xl border border-border-custom bg-bg-elevated px-4 focus-within:ring-2 focus-within:ring-accent-primary sm:max-w-sm">
          <Search className="size-4 shrink-0 text-text-secondary" aria-hidden />
          <span className="sr-only">Search posts</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts"
            className="w-full bg-transparent text-base text-text-primary outline-none placeholder:text-text-secondary"
          />
        </label>
        <div role="group" aria-label="View" className="flex gap-2">
          {(["Shelves", "List"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={chip(view === v)}>
              {v}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Topic" className="mt-4 flex flex-wrap gap-2">
        {[null, ...topics].map((t) => (
          <button key={t ?? "all"} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={chip(topic === t)}>
            {t ?? "All"}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">{`${shown.length} of ${posts.length} posts shown`}</p>

      {shown.length === 0 ? (
        <p className="mt-16 text-text-secondary">
          {posts.length === 0 ? "No posts yet." : "Nothing matches that. Try another word or pick All."}
        </p>
      ) : view === "List" ? (
        <ul className="mt-12 border-b border-border-custom">
          {shown.map((p) => (
            <li key={p.slug} className="border-t border-border-custom">
              <Link
                href={`/blog/${p.slug}`}
                className="group grid gap-2 py-6 outline-none focus-visible:ring-2 focus-visible:ring-accent-primary md:grid-cols-12 md:gap-8"
              >
                <span className="text-sm text-text-secondary md:col-span-3">
                  {formatDate(p.date)}
                  <span className="block">{p.readingTime}</span>
                </span>
                <span className="md:col-span-9">
                  <span className="block font-editorial text-2xl leading-snug text-text-primary group-hover:text-accent-primary sm:text-3xl">{p.title}</span>
                  <span className="mt-2 line-clamp-2 block text-text-secondary">{p.description}</span>
                  <span className="mt-2 block text-sm text-text-secondary">
                    {[topicOf(p), p.authorName].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        topics
          .filter((t) => shown.some((p) => topicOf(p) === t))
          .map((t) => (
            <section key={t} aria-label={t} className="mt-14">
              <h2 className="font-editorial text-3xl text-text-primary">{t}</h2>
              <Shelf posts={shown.filter((p) => topicOf(p) === t)} latestSlug={latestSlug} />
            </section>
          ))
      )}
    </>
  );
}
