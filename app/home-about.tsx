import Link from 'next/link';
import { APP_CONFIG } from '@/config/APP_CONFIG';
import { Icon } from './visuals';
import { StickerHeading } from './sticker-heading';
import { CompactAboutArt } from './compact-about-art';
import { founder } from '@/content/company-media';

export function HomeAbout() {
  return (
    <section className="home-about-section shell" id="story" aria-labelledby="home-about-title">
      {/* Client 2026-12-03: heading centred above the section, like the other home sections. */}
      <header className="section-header home-about-header">
        <StickerHeading id="home-about-title" kicker="Corporate · B2B · Wholesale · Export"
          rows={[[{ text: 'About', tone: 'pink' }, { text: 'Us', tone: 'purple' }]]} />
      </header>
      <div className="home-about-copy">
        <p className="home-about-lead">{APP_CONFIG.tagline}.</p>
        <div className="home-about-body">
          <p><strong>{APP_CONFIG.name}</strong> was founded with a vision to connect quality food products with markets across the globe. With over 4 years of experience in the healthy snacking industry, we supply makhana, roasted snacks, millet-based puffs and freeze-dried fruits.</p>
          <p>We focus on reliable sourcing, consistent quality and strong business partnerships, supplying distributors, wholesalers, retailers, food brands, corporate buyers, HORECA and importers.</p>
          {founder && <p className="home-about-founder"><strong>{founder.name}</strong>, {founder.role}</p>}
        </div>
        <div className="home-about-actions">
          <Link className="button yellow" href="/our-story">More about us <Icon name="arrow" /></Link>
          <Link className="text-link" href="/contact">Get a quote <Icon name="arrow" /></Link>
        </div>
      </div>

      <CompactAboutArt className="home-about-art" />
    </section>
  );
}
