import type { Metadata } from "next";
import BlogLibrary from "@/components/blog/BlogLibrary";
import { toSummary } from "@/components/blog/Book";
import Footer from "@/components/agency/Footer";
import { wrap } from "@/components/agency/SectionHead";
import HomeNavigation from "@/components/navigation/HomeNavigation";
import { getAllPosts } from "@/lib/blog";

const description =
  "Engineering notes from ChaiBytes on full stack architecture, SaaS performance, real-time WebSockets and AI workflows.";

export const metadata: Metadata = {
  title: "Blog — ChaiBytes",
  description,
  openGraph: { title: "Blog — ChaiBytes", description, type: "website", url: "https://www.chaibytes.in/blog" },
  twitter: { card: "summary_large_image", title: "Blog — ChaiBytes", description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "ChaiBytes Blog",
  url: "https://www.chaibytes.in/blog",
  description,
  publisher: { "@type": "Organization", name: "ChaiBytes", url: "https://www.chaibytes.in" },
  author: { "@type": "Organization", name: "ChaiBytes" },
};

export default async function BlogPage() {
  const posts = (await getAllPosts()).map(toSummary);

  return (
    <div className="min-h-screen overflow-x-clip bg-bg-base font-body text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeNavigation />
      <main className={`${wrap} pb-24 pt-32 md:pt-40`}>
        <h1 className="font-editorial text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">The ChaiBytes blog</h1>
        <p className="mb-10 mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
          How we build AI agents, voice systems and SaaS, written down. Pick a book off the shelf.
        </p>
        <BlogLibrary posts={posts} />
      </main>
      <Footer />
    </div>
  );
}
