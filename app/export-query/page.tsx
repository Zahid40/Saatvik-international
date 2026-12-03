import { exportSeo } from '@/content/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { APP_CONFIG } from '@/config/APP_CONFIG';
import { HomeTradeEnquiry } from '../home-trade-enquiry';
import { PageHero } from '../page-hero';
import { Icon } from '../visuals';
import { FloatingSnackDecor } from '../floating-snack-decor';

export const metadata: Metadata = {
  title: exportSeo.title,
  description: exportSeo.description,
  keywords: exportSeo.keywords,
  alternates: { canonical: '/export-query' },
};

export default function ExportQueryPage() {
  return (
    <main id="main" className="content-page export-query-page">
      <FloatingSnackDecor />
      <div className="shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Export Query</span></nav>
        <PageHero id="export-query-title" tone="blue" kicker="International sourcing enquiries"
          rows={[[{ text: 'Export', tone: 'lime' }], [{ text: 'Query', tone: 'red' }]]}
          intro={<>
            {/* Client copy 2026-11-30, verbatim. */}
            <p>We welcome international sourcing enquiries from importers, distributors, wholesalers and food businesses worldwide. Saatvik International offers a diverse range of quality food products, including makhana, flavoured snacks, millet-based puffs and freeze-dried fruits and other healthy snacks range with flexible bulk supply and private-label solutions. Our focus is on reliable sourcing, consistent quality and building long-term global business partnerships to meet your specific market requirements.</p>
            <p><strong>Looking to source quality products? Get in touch with us today to discuss your requirements!</strong></p>
          </>}
          actions={<a className="button primary" href="#enquiry">Start your export query <Icon name="arrow" /></a>}
          // Client 2026-12-03: IEC/APEDA and nitrogen-flushed chips replaced by the home page export points.
          facts={[
            { icon: 'ship', label: 'Export enquiries' },
            { icon: 'globe', label: 'International export capabilities' },
            { icon: 'truck', label: 'Logistics support' },
            { icon: 'layers', label: 'Vast Product Portfolio' },
            { icon: 'quality-check', label: 'Quality Assurance' },
            { icon: 'receipt', label: 'Clear Documents' },
            { icon: 'package', label: 'Flexible Export Packing Solutions' },
          ]} />
      </div>
      <HomeTradeEnquiry />
    </main>
  );
}
