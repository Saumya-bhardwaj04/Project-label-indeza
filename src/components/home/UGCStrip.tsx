import { useMemo } from 'react';

type InstagramReelItem = {
  permalink: string;
  coverUrl: string;
  fallbackCoverUrl: string;
};

// Real reel shortcodes from @label_indeza profile.
// Add/remove shortcodes here to control which reels appear.
const reelShortcodes = [
  'DXWsbIhze0n',
  'DXRb7o9TqXr',
  'DXOkkBgtPSs',
  'DXL75O0zdL6',
  'DXJ4uMwzY-s',
  'DXEILt7zal-',
  'DXCFW1SCQDm',
  'DXBqeZ7k6Kg',
];

const toReelPermalink = (shortcode: string) => `https://www.instagram.com/reel/${shortcode}/`;
const toReelCover = (shortcode: string) => `https://www.instagram.com/p/${shortcode}/media/?size=l`;
const toReelCoverFallback = (shortcode: string) =>
  `https://images.weserv.nl/?url=www.instagram.com/p/${shortcode}/media/?size=l`;

export default function UGCStrip() {
  const feedItems = useMemo<InstagramReelItem[]>(
    () => reelShortcodes.map((shortcode) => ({
      permalink: toReelPermalink(shortcode),
      coverUrl: toReelCover(shortcode),
      fallbackCoverUrl: toReelCoverFallback(shortcode),
    })),
    [],
  );

  const marqueeItems = useMemo(() => [...feedItems, ...feedItems], [feedItems]);

  return (
    <section>
      <div className="page-container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span className="inline-flex items-center justify-center gap-2">
              <iconify-icon icon="lucide:instagram" className="text-base"></iconify-icon>
              @LabelIndeza
            </span>
          </span>
          <h2 className="section-title" style={{ fontSize: 'clamp(18px, 2.2vw, 24px)' }}>INSTAFEED</h2>
        </div>

        <div className="insta-marquee" aria-label="Instagram feed marquee">
          <div className="insta-marquee-track">
            {marqueeItems.map((item, i) => (
              <a
                key={`${item.permalink}-${i}`}
                href={item.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="insta-media-card group"
                aria-label={`Open Instagram reel ${i + 1}`}
              >
                <img
                  src={item.coverUrl}
                  alt={`Instagram reel ${i + 1}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="insta-media"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackLoaded === 'true') return;
                    img.dataset.fallbackLoaded = 'true';
                    img.src = item.fallbackCoverUrl;
                  }}
                />

                <div className="insta-media-overlay">
                  <iconify-icon icon="lucide:play-circle" className="text-xl text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"></iconify-icon>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
