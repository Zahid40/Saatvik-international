import { catalogSeo } from '@/content/seo';
import Link from 'next/link';
import { Lineup } from '../lineup';
import { MakhanaGrades } from '../makhana-grades';
import { PanelButton } from '../shop';
import { Icon } from '../visuals';
import { StickerHeading } from '../sticker-heading';
import { APP_CONFIG } from '@/config/APP_CONFIG';
import { FloatingSnackDecor } from '../floating-snack-decor';

export const metadata = {
  title: catalogSeo.title,
  description: catalogSeo.description,
  keywords: catalogSeo.keywords,
};

export default function Page() {
  return (
    <main id="main" className="collection-page">
      <FloatingSnackDecor />
      <div className="shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">All products</span>
        </nav>
      </div>
      <Lineup collection />
      <MakhanaGrades />
      <div className="shell collection-cta">
        <div>
          <StickerHeading size="md" align="start" rays={false} kicker="One enquiry, many products"
            rows={[[{ text: 'Mix', tone: 'lime' }, { text: '&', tone: 'purple', small: true }], [{ text: 'Match', tone: 'pink' }]]} />
        </div>
        <div className="content-actions">
          <PanelButton className="button primary" panel="builder">
            Build a mixed enquiry <Icon name="arrow" />
          </PanelButton>
          <Link className="button yellow" href="/product-catalogue"><Icon name="download" /> Download catalogue</Link>
        </div>
      </div>
    </main>
  );
}
