import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { blogPosts, featuredPosts } from '@/lib/data/blog';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { SmartImage } from '@/components/shared/smart-image';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/shared/reveal';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'The Edit — Beauty Journal',
  description:
    'Expert beauty and fragrance guides from winoun — makeup tips, perfume guides, skincare rituals and the stories behind the world’s finest houses.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const hero = featuredPosts[0] ?? blogPosts[0];
  const rest = blogPosts.filter((p) => p.id !== hero.id);

  return (
    <div className="container-luxe py-10 md:py-14">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'The Edit' }]} />

      <header className="mt-6 max-w-2xl">
        <p className="eyebrow text-[hsl(var(--gold))]">The Edit</p>
        <h1 className="mt-3 font-display text-4xl font-light md:text-5xl">The Beauty Journal</h1>
        <p className="mt-4 text-muted-foreground">
          Expert guides, insider tips and the stories behind the world’s most coveted beauty.
        </p>
      </header>

      {/* Featured */}
      <Reveal className="mt-10">
        <Link href={`/blog/${hero.slug}`} className="group grid gap-8 overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
          <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-auto md:h-full md:min-h-[24rem]">
            <SmartImage src={hero.cover} alt={hero.title} fill priority sizes="(max-width:768px) 100vw, 50vw" fallbackLabel={hero.title} className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <Badge variant="gold" className="self-start">{hero.category}</Badge>
            <h2 className="mt-5 font-display text-3xl font-light leading-tight transition-colors group-hover:text-[hsl(var(--gold))] md:text-4xl">
              {hero.title}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{hero.excerpt}</p>
            <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
              <span>{hero.author}</span>
              <span>·</span>
              <span>{formatDate(hero.publishedAt)}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {hero.readingTime} min</span>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-luxe text-[hsl(var(--gold))]">
              Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </Reveal>

      {/* Grid */}
      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post, i) => (
          <Reveal key={post.id} delay={(i % 3) * 0.06}>
            <Link href={`/blog/${post.slug}`} className="group flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-secondary">
                <SmartImage src={post.cover} alt={post.title} fill sizes="(max-width:768px) 100vw, 33vw" fallbackLabel={post.title} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <Badge variant="gold" className="absolute left-4 top-4">{post.category}</Badge>
              </div>
              <h3 className="mt-5 font-display text-xl leading-snug transition-colors group-hover:text-[hsl(var(--gold))]">{post.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                <span>{formatDate(post.publishedAt)}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readingTime} min</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
