import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Rethink_Sans } from 'next/font/google';
import BriefDialog from '@/components/BriefDialog';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';
import SiteEffects from '@/components/SiteEffects';
import WhatsAppButton from '@/components/WhatsApp';
import { JsonLd } from '@/components/Text';
import { getContent } from '@/lib/api';
import { organizationLd, siteUrl, websiteLd } from '@/lib/seo';
import './globals.css';

// Self-hosted at build time: no request to Google from the visitor's browser, no layout shift.
const sans = Rethink_Sans({ subsets: ['latin'], variable: '--font-rethink', display: 'swap' });
// Only used inside the illustrative website mock, so it is not preloaded.
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-instrument', display: 'swap', preload: false });

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark' };

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: c.seo.title, template: c.seo.titleTemplate },
    description: c.seo.description,
    applicationName: c.site.name,
    keywords: c.site.keywords,
    authors: [{ name: c.site.name }],
    creator: c.site.name,
    publisher: c.site.name,
    openGraph: { type: 'website', siteName: c.site.name, title: c.seo.title, description: c.seo.description, url: '/', locale: 'en_US' },
    twitter: { card: 'summary_large_image', title: c.seo.title, description: c.seo.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    formatDetection: { telephone: false },
  };
}

// Without JavaScript nothing would ever add the "in" class, so show everything up front.
const NO_JS = '<style>.reveal .line-in,.fade,.log p{transform:none!important;opacity:1!important}.step,.w{opacity:1!important}.g-underline{background-size:100% 1.5px!important}</style>';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const c = await getContent();
  return (
    <html lang={c.site.locale} className={`${sans.variable} ${serif.variable}`} data-scroll-behavior="smooth">
      <head>
        <noscript dangerouslySetInnerHTML={{ __html: NO_JS }} />
      </head>
      <body>
        <div className="field" aria-hidden="true">
          <div className="bloom b1" />
          <div className="bloom b2" />
          <div className="bloom b3" />
          <div className="grain" />
        </div>
        <div className="cursor-light" aria-hidden="true" />
        <div className="cursor" aria-hidden="true">
          <div className="cursor-ring" />
          <div className="cursor-dot" />
        </div>

        <Nav
          mark={c.site.mark}
          rest={c.site.rest}
          links={c.nav}
          cta={c.ui.startProject}
          labels={{ home: c.ui.home, primary: c.ui.primaryNav, open: c.ui.openMenu, close: c.ui.closeMenu }}
        />
        {children}
        <Footer c={c} />
        <WhatsAppButton site={c.site} ui={c.ui} />
        <BriefDialog copy={c.brief} email={c.site.email} whatsapp={c.site.whatsapp?.number} />
        <SiteEffects />

        <JsonLd data={organizationLd(c)} />
        <JsonLd data={websiteLd(c)} />
      </body>
    </html>
  );
}
