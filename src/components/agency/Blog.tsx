import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Shelf, toSummary } from "@/components/blog/Book";
import { getAllPosts } from "@/lib/blog";
import SectionHead, { wrap } from "./SectionHead";

export default async function Blog() {
  // Cached for five minutes so the home page does not wait on the blog API for every visit.
  const posts = (await getAllPosts({ revalidate: 300 })).slice(0, 4).map(toSummary);
  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-title" className="border-t border-border-custom bg-bg-base py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="blog-title" title={<>From the blog.</>}>
          Notes on what we build and how it works. Each post is a book on the shelf.
        </SectionHead>
        <Shelf posts={posts} latestSlug={posts[0].slug} />
        <Link href="/blog" className="text-link mt-8 text-text-primary">
          All posts <ArrowUpRight aria-hidden />
        </Link>
      </div>
    </section>
  );
}
