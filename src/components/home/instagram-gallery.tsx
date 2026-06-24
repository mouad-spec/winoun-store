import { Instagram } from 'lucide-react';
import { SmartImage } from '@/components/shared/smart-image';
import { SectionHeading } from '@/components/shared/section-heading';
import { unsplash, IMAGES } from '@/lib/images';

const gallery = [
  IMAGES.editorial[0],
  IMAGES.makeup[1],
  IMAGES.perfume[1],
  IMAGES.skincare[2],
  IMAGES.editorial[3],
  IMAGES.makeup[3],
];

export function InstagramGallery() {
  return (
    <section className="section container-luxe">
      <SectionHeading
        eyebrow="@winoun.beauty"
        title="Follow the Maison"
        description="Tag #winounBeauty for a chance to be featured. Join a community of two million beauty lovers."
      />

      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
        {gallery.map((id, i) => (
          <a
            key={i}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden rounded-lg bg-secondary"
          >
            <SmartImage
              src={unsplash(id, 500, 500)}
              alt="winoun on Instagram"
              fill
              sizes="(max-width: 768px) 33vw, 16vw"
              fallbackLabel="winoun"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 grid place-items-center bg-noir/0 opacity-0 transition-all duration-300 group-hover:bg-noir/40 group-hover:opacity-100">
              <Instagram className="h-6 w-6 text-ivory" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
