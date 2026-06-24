import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container-luxe flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow text-[hsl(var(--gold))]">Error 404</p>
      <h1 className="mt-4 font-display text-5xl font-light md:text-7xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you are looking for has drifted away like a fading scent. Let us
        guide you back.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="gold" size="lg">
          <Link href="/">Return Home</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/shop">Explore the Boutique</Link>
        </Button>
      </div>
    </div>
  );
}
