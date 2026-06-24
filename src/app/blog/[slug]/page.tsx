import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, ArrowLeft } from 'lucide-react';
import { blogPosts, getPost } from '@/lib/data/blog';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { SmartImage } from '@/components/shared/smart-image';
import { Badge } from '@/components/ui/badge';
import { NewsletterForm } from '@/components/shared/newsletter-form';
import { JsonLd, articleSchema, breadcrumbSchema } from '@/components/seo/json-ld';
import { formatDate } from '@/lib/utils';
import type { BlogBlock } from '@/types';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Article not found' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
  };
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-10 font-display text-2xl font-medium md:text-3xl">{block.text}</h2>;
    case 'quote':
      return (
        <blockquote className="my-8 border-l-2 border-[hsl(var(--gold))] pl-6">
          <p className="font-display text-2xl font-light italic leading-snug">“{block.text}”</p>
          {block.cite && <cite className="mt-3 block text-sm not-italic text-muted-foreground">— {block.cite}</cite>}
        </blockquote>
      );
    case 'list':
      return (
        <ul className="my-6 space-y-2">
          {block.items.map((it, i) => (
            <li key={i} className="flex items-start gap-3 text-muted-foreground">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--gold))]" />
              {it}
            </li>
          ))}
        </ul>
      );
    default:
      return <p className="mt-5 leading-relaxed text-muted-foreground">{block.text}</p>;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);
  const more = (related.length ? related : blogPosts.filter((p) => p.id !== post.id)).slice(0, 3);

  return (
    <article className="py-10 md:py-14">
      <JsonLd
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'The Edit', url: '/blog' },
            { name: post.title, url: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <div className="container-luxe">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'The Edit', href: '/blog' }, { label: post.category }]} />
      </div>

      {/* Header */}
      <header className="container-luxe mx-auto mt-8 max-w-3xl text-center">
        <Badge variant="gold">{post.category}</Badge>
        <h1 className="mt-5 text-balance font-display text-4xl font-light leading-tight md:text-5xl">{post.title}</h1>
        <div className="mt-6 flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <span>{post.author} · {post.authorRole}</span>
          <span>·</span>
          <span>{formatDate(post.publishedAt)}</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readingTime} min read</span>
        </div>
      </header>

      {/* Cover */}
      <div className="container-luxe mx-auto mt-10 max-w-4xl">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-secondary shadow-luxe">
          <SmartImage src={post.cover} alt={post.title} fill priority sizes="(max-width:1024px) 100vw, 900px" fallbackLabel={post.title} className="object-cover" />
        </div>
      </div>

      {/* Body */}
      <div className="container-luxe mx-auto mt-12 max-w-2xl">
        <p className="text-pretty font-display text-xl font-light leading-relaxed text-foreground/90">{post.excerpt}</p>
        <div className="mt-4">
          {post.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <Badge key={t} variant="muted" className="normal-case tracking-normal">#{t}</Badge>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 rounded-2xl border border-border bg-secondary/40 p-8 text-center">
          <p className="eyebrow text-[hsl(var(--gold))]">The winoun List</p>
          <h3 className="mt-3 font-display text-2xl">Enjoyed this? Get the next one first.</h3>
          <div className="mx-auto mt-5 max-w-md">
            <NewsletterForm />
          </div>
        </div>

        <Link href="/blog" className="mt-12 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to The Edit
        </Link>
      </div>

      {/* Related */}
      {more.length > 0 && (
        <div className="container-luxe mt-20 border-t border-border pt-12">
          <h2 className="font-display text-2xl">More to read</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="group flex flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-secondary">
                  <SmartImage src={p.cover} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" fallbackLabel={p.title} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-4 font-display text-lg leading-snug transition-colors group-hover:text-[hsl(var(--gold))]">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
