import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/agency/Footer";
import { formatDate } from "@/components/blog/Book";
import HomeNavigation from "@/components/navigation/HomeNavigation";

const options = {
  theme: "one-dark-pro",
  keepBackground: true,
};

interface BlogPostProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found — ChaiBytes",
    };
  }

  return {
    title: `${post.title} — ChaiBytes`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `https://www.chaibytes.in/blog/${slug}`,
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "datePublished": post.date,
    "url": `https://www.chaibytes.in/blog/${slug}`,
    "author": {
      "@type": "Organization",
      "name": "ChaiBytes",
      "url": "https://www.chaibytes.in"
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-bg-base font-body text-text-primary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeNavigation />
      <main className="mx-auto w-full max-w-3xl px-5 pb-24 pt-32 sm:px-8">
        <Link href="/blog" className="text-link text-text-secondary">
          <ArrowLeft aria-hidden /> All posts
        </Link>

        <header className="mb-12 mt-8 border-b border-border-custom pb-8">
          <h1 className="font-editorial text-4xl leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">{post.title}</h1>
          <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">{post.description}</p>
          <p className="mt-6 text-sm text-text-secondary">
            {[post.authorName, formatDate(post.date), post.readingTime, ...post.tags].filter(Boolean).join(" · ")}
          </p>
        </header>

        {post.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element -- cover hosts come from the blog API
          <img src={post.coverImage} alt="" className="mb-12 w-full rounded-xl border border-border-custom" />
        )}

        <article className="article">
          {post.content.trim().startsWith("<") || post.content.includes("</p>") || post.content.includes("</h2>") ? (
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          ) : (
            <MDXRemote
              source={post.content}
              options={{
                mdxOptions: {
                  rehypePlugins: [[rehypePrettyCode as any, options]],
                },
              }}
            />
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
