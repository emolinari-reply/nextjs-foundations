import Image, { getImageProps } from 'next/image';

// A neutral placeholder for remote images; it does not represent their contents.
const blurDataURL = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="10" height="10"%3E%3Crect width="10" height="10" fill="%239ca3af"/%3E%3C/svg%3E';

const images = [
  { src: 'https://picsum.photos/800/600?random=1', alt: 'Gallery photograph 1' },
  { src: 'https://picsum.photos/800/600?random=2', alt: 'Gallery photograph 2' },
  { src: 'https://picsum.photos/800/600?random=3', alt: 'Gallery photograph 3' },
  { src: 'https://picsum.photos/800/600?random=4', alt: 'Gallery photograph 4' },
];

function HeroWithArtDirection() {
  const common = {
    alt: 'Featured gallery photograph',
    sizes: '(max-width: 896px) 100vw, 896px',
    fetchPriority: 'high' as const,
    loading: 'eager' as const,
  };
  const { props: desktop } = getImageProps({
    ...common,
    src: 'https://picsum.photos/id/10/1440/600',
    width: 1440,
    height: 600,
    quality: 85,
  });
  const { props: mobile } = getImageProps({
    ...common,
    src: 'https://picsum.photos/id/10/750/900',
    width: 750,
    height: 900,
    quality: 75,
  });

  return (
    <picture className="relative block aspect-[5/6] overflow-hidden rounded-lg lg:aspect-[12/5]">
      <source media="(min-width: 1024px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
      <img {...mobile} alt={common.alt} className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );
}

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-8 font-bold text-3xl">Photo Gallery</h1>
      <section className="mb-8" aria-label="Featured photograph">
        <HeroWithArtDirection />
      </section>
      <div className="grid grid-cols-2 gap-4">
        {images.map((image) => (
          <div key={image.src} className="relative aspect-[4/3]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              quality={75}
              placeholder="blur"
              blurDataURL={blurDataURL}
              sizes="(max-width: 896px) 50vw, 408px"
              className="rounded-lg object-cover"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
