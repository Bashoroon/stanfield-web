import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PostCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { posts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "News, ideas and activities from Stanfield Comprehensive Academy.",
};

export default function BlogPage() {
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero title="Blog" eyebrow="Latest News" intro="Ideas, activities and stories from our classrooms." image="science-fair" position="50% 35%" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal className="mb-6">
          <PostCard post={first} featured />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
