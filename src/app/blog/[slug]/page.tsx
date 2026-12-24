import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PostCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { formatDate, getPost, posts } from "@/lib/content";
import { photo, site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { abs, breadcrumbSchema, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: { url: photo(post.image), alt: post.title },
    type: "article",
    publishedTime: post.date,
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [abs(photo(post.image))],
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: abs("/images/brand/crest.png") } },
    mainEntityOfPage: abs(`/blog/${post.slug}`),
    articleSection: post.categories[0],
    inLanguage: "en-NG",
  };

  return (
    <>
      <JsonLd data={[postSchema, breadcrumbSchema([{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])]} />
      <article>
        <header className="relative isolate overflow-hidden bg-navy-950 pb-40 pt-44 text-white">
          <div aria-hidden="true" className="absolute -right-32 top-0 -z-10 size-[36rem] rounded-full bg-navy-700/40 blur-3xl" />
          <div className="mx-auto max-w-4xl px-6">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-gold-300">
              <ArrowLeft className="size-4" aria-hidden="true" /> Blog
            </Link>
            <p className="mt-8 flex flex-wrap gap-2">
              {post.categories.map((c) => (
                <span key={c} className="rounded-full border border-gold-500/40 px-3 py-1 text-xs font-bold text-gold-300">
                  {c}
                </span>
              ))}
            </p>
            <h1 className="font-display mt-6 animate-[fadeUp_.9s_both] text-5xl leading-[1.02] md:text-7xl">{post.title}</h1>
            <p className="mt-6 text-white/60">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · By {post.author}
            </p>
          </div>
        </header>
        <div className="mx-auto -mt-28 max-w-5xl px-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-2xl">
            <Image src={photo(post.image)} alt="" fill preload sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="prose-school mx-auto max-w-3xl px-6 py-16">
          {post.body.map((b, i) => {
            if (b.type === "h2")
              return (
                <h2 key={i} className="font-display mt-14 text-4xl text-navy-900">
                  {b.text}
                </h2>
              );
            if (b.type === "item")
              return (
                <section key={i} className="my-6 rounded-3xl border-l-4 border-gold-500 bg-white p-6 ring-1 ring-navy-900/5">
                  <h3 className="font-display text-2xl text-navy-900">{b.title}</h3>
                  <p className="!my-2 !text-base">{b.text}</p>
                </section>
              );
            return i === 0 ? (
              <p key={i} className="font-display !text-2xl !leading-snug !text-navy-900">
                {b.text}
              </p>
            ) : (
              <p key={i}>{b.text}</p>
            );
          })}
        </div>
      </article>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-4xl text-navy-900">More from the blog</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
