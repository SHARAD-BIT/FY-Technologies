/** Shape of everything the content API returns. */

export type Line = { text: string; chrome?: boolean };
export type TextPart = { text: string; chrome?: boolean; strong?: boolean };
export type NavLink = { label: string; href: string };
export type Faq = { q: string; a: string };
export type Item = { title: string; body: string };

/** A product that is live and can be visited. */
export interface Project {
  slug: string;
  name: string;
  url: string;
  /** The address as shown in the browser frame. */
  host: string;
  kind: string;
  summary: string;
  tags: string[];
  /** A website: one picture of its first screen, shown in a browser frame. */
  image?: ProjectImage;
  /** An app: its screens, shown in phone frames. Each has a short label. */
  screens?: (ProjectImage & { label: string })[];
  /** Link text, when the default "Visit site" does not fit. */
  cta?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** What every standalone page has: where it lives, its search listing and its opening screen. */
export interface PageBase {
  path: string;
  /** Day this page's content last changed (YYYY-MM-DD). Bump it when you edit the page: it is the page's lastmod in sitemap.xml. */
  updated?: string;
  /** Short name used in the breadcrumb. */
  crumb: string;
  seo: { title: string; description: string };
  hero: { title: Line[]; lede: string };
  /** Keeps the page out of search results and sitemap.xml. For pages that are only useful to people we send the link to. */
  noindex?: boolean;
}

export interface Pages {
  services: PageBase & {
    together: { title: Line[]; lede: string; items: Item[] };
    engage: { title: Line[]; items: Item[]; more: NavLink };
  };
  work: PageBase & {
    items: { key: 'website' | 'crm' | 'lms' | 'apps'; title: Line[]; body: string; points: string[]; link: NavLink }[];
    also: { title: Line[]; items: Item[] };
  };
  process: PageBase & {
    stepsTitle: Line[];
    labels: { get: string; need: string };
    /** One entry per step in `process.steps`, in the same order. */
    details: { get: string; need: string }[];
    working: { title: Line[]; items: Item[] };
    after: { title: Line[]; lede: string; items: string[] };
    faqTitle: Line[];
    faq: Faq[];
  };
  about: PageBase & {
    statement: TextPart[];
    body: string[];
    values: { title: Line[]; items: Item[] };
    never: { title: Line[]; items: string[] };
  };
  faq: PageBase & { generalTitle: Line[]; workingTitle: Line[]; serviceMore: string };
  careers: PageBase & {
    openTitle: Line[];
    /** The roles being hired for. `body` is optional: a sentence or two about the role. */
    positions: { title: string; body?: string }[];
    /** Button text, and the start of the email subject it opens ("Application: Content Creator"). */
    apply: string;
    subject: string;
    /** The sentence around the email address: "<applyBefore> name@company.com <applyAfter>". */
    applyBefore: string;
    applyAfter: string;
    /** The application form an Apply button opens. Its title is followed by the position. */
    form: {
      title: string;
      sub: string;
      fields: {
        name: string;
        email: string;
        phone: string;
        city: string;
        experience: string;
        notice: string;
        currentCtc: string;
        expectedCtc: string;
        company: string;
        link: string;
        resume: string;
        aadhaar: string;
        message: string;
      };
      experienceOptions: string[];
      noticeOptions: string[];
      choose: string;
      ctcPlaceholder: string;
      resumeHint: string;
      aadhaarHint: string;
      optional: string;
      submit: string;
      sending: string;
      close: string;
      invalid: string;
      fileType: string;
      fileSize: string;
      aadhaarType: string;
      aadhaarSize: string;
      busy: string;
      sent: string;
      failed: string;
    };
  };
  vault: PageBase & {
    form: {
      emailTitle: string;
      emailSub: string;
      email: string;
      next: string;
      emailInvalid: string;
      docsTitle: string;
      docsSub: string;
      hint: string;
      sendingAs: string;
      change: string;
      /** One upload box for each. `key` is the form field name, `label` is written on the box and in the email. */
      docs: { key: string; label: string }[];
      upload: string;
      replace: string;
      remove: string;
      badType: string;
      badSize: string;
      none: string;
      total: string;
      oneReady: string;
      manyReady: string;
      submit: string;
      sending: string;
      busy: string;
      failed: string;
      sentTitle: string;
      sent: string;
      again: string;
      subject: string;
      noScript: string;
    };
  };
  contact: PageBase & {
    emailLabel: string;
    whatsappLabel: string;
    phoneLabel: string;
    addressLabel: string;
    next: { title: string; steps: Item[] };
    formTitle: string;
  };
}

export interface Service {
  slug: string;
  /** Day this service's content last changed (YYYY-MM-DD); its lastmod in sitemap.xml. */
  updated?: string;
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
    /** Numbers people can call. `label` is what is shown, `tel` is the full number for the link. */
    phones: { label: string; tel: string }[];
    /** The WhatsApp number (digits only, with country code) and the message a new chat starts with. */
    whatsapp?: { number: string; label: string; greeting: string };
    /** The company page on LinkedIn. */
    linkedin?: string;
    /**
     * The office address. `lines` is how it is shown, one line each; the other fields feed
     * search engines. `mapUrl` is optional: without it the map link searches for the address.
     */
    address?: { lines: string[]; street: string; locality: string; region: string; postalCode: string; country: string; mapUrl?: string };
    locale: string;
    keywords: string[];
  };
  /** `updated` is the day the home page's content last changed (YYYY-MM-DD); its lastmod in sitemap.xml. */
  seo: { title: string; titleTemplate: string; updated?: string; description: string; ogTitle: Line[]; ogTagline: string };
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
    newTab: string;
    whatsapp: string;
    linkedin: string;
    map: string;
  };
  nav: NavLink[];
  hero: { title: Line[]; sub: TextPart[]; secondaryCta: NavLink; proof: string[] };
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
    more: NavLink;
    crm: { title: string; body: string; features: string[]; demo: CrmDemo };
    lms: { title: string; body: string; features: string[]; demo: LmsDemo };
    apps: { title: string; body: string; features: string[]; demo: AppsDemo };
  };
  projects: { title: Line[]; lede: string; visit: string; items: Project[] };
  compare: {
    title: Line[];
    lede: string;
    caption: string;
    rowHeader: string;
    options: { no: string; name: string; desc: string }[];
    rows: { label: string; a: string; b: string }[];
    link: string;
  };
  services: { title: Line[]; more: NavLink; items: Service[] };
  servicePage: {
    services: string;
    includesTitle: Line[];
    fitTitle: Line[];
    faqTitle: Line[];
    relatedTitle: Line[];
    allServices: string;
  };
  process: { title: Line[]; more: NavLink; steps: { label: string; title: string; body: string }[] };
  proof: { ghost: string; lead: Line[]; body: string; stats: { value: string; label: string; body: string }[] };
  why: {
    title: Line[];
    more: NavLink;
    tiles: Item[];
    log: { command: string; version: string; rows: { label: string; status: string }[] };
  };
  faq: { title: Line[]; more: NavLink; items: Faq[] };
  pages: Pages;
  cta: { title: Line[]; lede: string; secondary: string; whatsapp: string };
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
    whatsapp: string;
    whatsappSent: string;
    whatsappInvalid: string;
    whatsappFallback: string;
  };
  notFound: { seoTitle: string; title: Line[]; body: string; cta: string };
}
