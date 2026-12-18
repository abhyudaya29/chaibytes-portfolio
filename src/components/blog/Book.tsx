import Link from "next/link";
import type { PostData } from "@/lib/blog";

export type PostSummary = Pick<PostData, "slug" | "title" | "date" | "description" | "tags" | "readingTime" | "authorName">;

export function toSummary({ slug, title, date, description, tags, readingTime, authorName }: PostData): PostSummary {
  return { slug, title, date, description, tags, readingTime, authorName };
}

/** The first tag is the shelf a post sits on. */
export const topicOf = (post: PostSummary) => post.tags[0] ?? "Notes";

export function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

// Fixed cover stock in both themes: cream ink stays readable on every one.
const COVERS = ["#541b04", "#8e3a12", "#3b2a1f", "#6e4a12", "#24382f"];

/** Colour follows the slug, so a book keeps its cover when the shelf is filtered. */
const coverOf = (slug: string) => COVERS[[...slug].reduce((n, ch) => n + ch.charCodeAt(0), 0) % COVERS.length];

export default function Book({ post, latest }: { post: PostSummary; latest?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={{ backgroundColor: coverOf(post.slug) }}
      className="relative flex aspect-[3/4] w-full flex-col rounded-l-[4px] rounded-r-xl py-4 pl-7 pr-4 text-[#fdf8f3] shadow-[0_14px_22px_-14px_rgb(0_0_0/0.7)] outline-none transition-[translate] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-4 focus-visible:ring-offset-bg-base motion-safe:hover:-translate-y-2"
    >
      {/* Spine crease */}
      <span aria-hidden className="absolute inset-y-0 left-3 w-px bg-white/20 shadow-[-2px_0_0_rgb(0_0_0/0.3)]" />
      <span className="flex justify-between gap-2 text-xs text-[#ecdcc6]">
        <span className="truncate">{topicOf(post)}</span>
        {latest && <span className="shrink-0 font-semibold">Latest</span>}
      </span>
      <span className="mt-4 line-clamp-6 font-editorial text-xl leading-[1.15] sm:text-2xl">{post.title}</span>
      <span className="mt-auto pt-3 text-xs leading-relaxed text-[#ecdcc6]">
        {post.authorName && <span className="block truncate">{post.authorName}</span>}
        {post.readingTime}
      </span>
    </Link>
  );
}

/** A row of books standing on a plank. */
export function Shelf({ posts, latestSlug }: { posts: PostSummary[]; latestSlug?: string }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:grid-cols-4">
      {posts.map((p) => (
        <li key={p.slug} className="border-b-[10px] border-bg-elevated pt-8 shadow-[0_1px_0_var(--border-custom)]">
          <div className="mx-auto max-w-56">
            <Book post={p} latest={p.slug === latestSlug} />
          </div>
        </li>
      ))}
    </ul>
  );
}
