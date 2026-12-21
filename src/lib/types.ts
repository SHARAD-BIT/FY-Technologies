/** Shape of everything the content API returns. */

export type Line = { text: string; chrome?: boolean };
export type TextPart = { text: string; chrome?: boolean; strong?: boolean };
export type NavLink = { label: string; href: string };
export type Faq = { q: string; a: string };

export interface Service {
  slug: string;
  name: string;
  /** Value ticked in the brief form when the visitor comes from this service. */
  briefValue: string;
  /** Short label and one-liner used in the services grid on the home page. */
  cell: { tag: string; label: string; blurb: string };
  /** Paragraph used in the services list on the home page. */
  summary: string;
  seo: { title: string; description: string };
  hero: { title: Line[]; lede: string };
  includes: { title: string; body: string }[];
  fit: string[];
  faq: Faq[];
}

export interface CrmDemo {
  nav: string[];
  search: string;
  newDeal: string;
  user: string;
  kpis: { label: string; value: string }[];
  columns: {
    name: string;
    count: number;
    deals: { name: string; note: string; action: string; owner: string; won?: boolean; moving?: boolean }[];
    slot?: boolean;
  }[];
}

export interface LmsDemo {
  crumb: string;
  title: string;
  time: { now: string; total: string };
  tabs: string[];
  module: { name: string; progress: string };
  lessons: { title: string; length: string; state: 'done' | 'now' | 'todo' }[];
  certificate: { title: string; note: string };
}

export interface AppsDemo {
  clock: string;
  title: string;
  segments: string[];
  summary: { label: string; value: string };
  visits: { time: string; title: string; client: string; done: boolean }[];
  android: { label: string; tabs: string[] };
  ios: { label: string; tabs: string[] };
}

export interface SampleSite {
  brand: string;
  nav: string[];
  cta: string;
  headline: string;
  body: string;
  primary: string;
  secondary: string;
  strip: string[];
  projectsTitle: string;
  viewAll: string;
  projects: { name: string; type: string }[];
  quote: { text: string; by: string };
  steps: { no: string; title: string; body: string }[];
}

export interface SiteContent {
  site: {
    name: string;
    mark: string;
    rest: string;
    description: string;
    email: string;
    locale: string;
    keywords: string[];
  };
  seo: { title: string; titleTemplate: string; description: string; ogTitle: Line[]; ogTagline: string };
  ui: {
    startProject: string;
    openMenu: string;
    closeMenu: string;
    home: string;
    scroll: string;
    backToTop: string;
    learnMore: string;
    primaryNav: string;
    breadcrumb: string;
  };
  nav: NavLink[];
  hero: { title: Line[]; sub: string; secondaryCta: NavLink; proof: string[] };
  built: { title: Line[]; url: { scheme: string; host: string }; caption: string; sample: SampleSite };
  marquee: { label: string; rows: string[][] };
  intro: {
    statement: TextPart[];
    body: string;
    links: (NavLink & { quiet?: boolean })[];
    support: { tag: string; label: string; blurb: string; href: string };
  };
  pain: { big: TextPart[]; small: { before: string; underline: string; after: string }; cta: string };
  work: {
    title: Line[];
    link: string;
    crm: { title: string; body: string; features: string[]; demo: CrmDemo };
    lms: { title: string; body: string; features: string[]; demo: LmsDemo };
    apps: { title: string; body: string; features: string[]; demo: AppsDemo };
  };
  compare: {
    title: Line[];
    lede: string;
    caption: string;
    rowHeader: string;
    options: { no: string; name: string; desc: string }[];
    rows: { label: string; a: string; b: string }[];
    link: string;
  };
  services: { title: Line[]; items: Service[] };
  servicePage: {
    services: string;
    includesTitle: Line[];
    fitTitle: Line[];
    faqTitle: Line[];
    relatedTitle: Line[];
    allServices: string;
  };
  process: { title: Line[]; steps: { label: string; title: string; body: string }[] };
  proof: { ghost: string; lead: Line[]; body: string; stats: { value: string; label: string; body: string }[] };
  why: {
    title: Line[];
    tiles: { title: string; body: string }[];
    log: { command: string; version: string; rows: { label: string; status: string }[] };
  };
  faq: { title: Line[]; items: Faq[] };
  cta: { title: Line[]; lede: string; secondary: string };
  footer: { line: string; columns: { title: string; links: (NavLink & { brief?: boolean })[] }[]; copyright: string };
  brief: {
    title: string;
    sub: string;
    needLabel: string;
    needs: string[];
    name: string;
    email: string;
    company: string;
    optional: string;
    message: string;
    submit: string;
    sending: string;
    close: string;
    invalid: string;
    sent: string;
    mailFallback: string;
    failed: string;
    subject: string;
  };
  notFound: { seoTitle: string; title: Line[]; body: string; cta: string };
}
