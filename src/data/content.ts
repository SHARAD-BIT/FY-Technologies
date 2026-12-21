import type { SiteContent } from '@/lib/types';

/**
 * The content store behind /api/content.
 *
 * Today it is this file. To move content into a CMS or database, change what the
 * route handlers in src/app/api read from, or point CONTENT_API_URL at another
 * backend that returns the same shape. Nothing in src/components holds copy.
 */
export const content: SiteContent = {
  site: {
    name: 'FY Technologies',
    mark: 'FY',
    rest: 'Technologies',
    description:
      'FY Technologies designs and builds websites, CRMs, learning platforms and mobile apps for Android and iOS. One team, from the first sketch to launch and after.',
    // TODO: replace with the real inbox before launch.
    email: 'hello@fytechnologies.example',
    locale: 'en',
    keywords: [
      'website development company',
      'custom CRM development',
      'LMS development',
      'Android app development',
      'iOS app development',
      'mobile app development company',
      'IT services company',
    ],
  },

  seo: {
    title: 'FY Technologies | Website, CRM, LMS and Mobile App Development',
    titleTemplate: '%s | FY Technologies',
    description:
      'FY Technologies builds websites, custom CRMs, learning platforms and Android and iOS apps. One team designs it, builds it and looks after it once it is live.',
    ogTitle: [{ text: 'Made to fit.' }, { text: 'Built to last.', chrome: true }],
    ogTagline: 'Websites, CRM, LMS, Android and iOS apps',
  },

  ui: {
    startProject: 'Start a project',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: 'Home',
    scroll: 'Scroll',
    backToTop: 'Back to top',
    learnMore: 'Learn more',
    primaryNav: 'Primary',
    breadcrumb: 'Breadcrumb',
  },

  nav: [
    { label: 'What we build', href: '/#build' },
    { label: 'Services', href: '/#services' },
    { label: 'Process', href: '/#process' },
    { label: 'Why FY', href: '/#why' },
    { label: 'FAQ', href: '/#faq' },
  ],

  hero: {
    title: [{ text: 'Made to fit.' }, { text: 'Built to last.', chrome: true }],
    sub: 'FY Technologies designs and builds websites, CRMs, learning platforms and mobile apps for Android and iOS. One team, from the first sketch to the day it goes live, and after.',
    secondaryCta: { label: 'See what we build', href: '/#build' },
    proof: ['Websites', 'CRM', 'LMS', 'Android & iOS apps'],
  },

  built: {
    title: [{ text: 'A website that' }, { text: 'pulls its weight.', chrome: true }],
    url: { scheme: 'https://', host: 'yourbusiness.com' },
    caption:
      'An illustrative build. Yours starts from a blank page and is designed around your business and the people you want to reach.',
    sample: {
      brand: 'Halden',
      nav: ['Projects', 'Studio', 'Journal', 'Contact'],
      cta: 'Enquire',
      headline: 'Homes shaped by light, built to be lived in.',
      body: 'An architecture and interiors studio. We design calm, practical homes and see every one through to the last door handle.',
      primary: 'See the projects',
      secondary: 'How we work',
      strip: ['Residential', 'Hospitality', 'Workplace', 'Restoration', 'Interiors'],
      projectsTitle: 'Selected projects',
      viewAll: 'View all',
      projects: [
        { name: 'Courtyard House', type: 'Private residence' },
        { name: 'The Lantern Rooms', type: 'Boutique hotel' },
        { name: 'Mill Lane Studio', type: 'Workplace conversion' },
      ],
      quote: {
        text: 'We start with how you want to live, then draw the walls around it.',
        by: 'The studio, on every first meeting',
      },
      steps: [
        { no: '01', title: 'Listen', body: 'A site visit and a long conversation before anything is drawn.' },
        { no: '02', title: 'Draw', body: 'Plans, models and material boards you can hold in your hand.' },
        { no: '03', title: 'Build', body: 'On site every week until the keys are back with you.' },
      ],
    },
  },

  marquee: {
    label: 'What lands on our desk',
    rows: [
      ['Company websites', 'Online stores', 'Sales CRMs', 'Lead tracking', 'Customer portals', 'Admin dashboards', 'Booking systems'],
      ['Course platforms', 'Live classes', 'Quizzes & certificates', 'Android apps', 'iOS apps', 'Payment gateways', 'Push notifications'],
    ],
  },

  intro: {
    statement: [
      { text: 'Websites that bring the work in,' },
      { text: 'systems that keep it moving,', chrome: true },
      { text: 'apps that put it in your customer’s pocket.' },
    ],
    body: 'FY Technologies is an IT services company. We design and build websites, CRMs, learning platforms and mobile apps, then look after them once they’re live. One team, one point of contact.',
    links: [
      { label: 'All services', href: '/#services' },
      { label: 'How we work', href: '/#process', quiet: true },
    ],
    support: {
      tag: 'After launch',
      label: 'Support & Maintenance',
      blurb: 'Updates, fixes and new features',
      href: '/#process',
    },
  },

  pain: {
    big: [
      { text: 'You’ve got customers to answer, a team to run, and' },
      { text: 'targets to hit.', strong: true },
    ],
    small: {
      before: 'The last thing you need is software that makes you ',
      underline: 'work around it',
      after: ': a website nobody can update, a CRM nobody opens, an app that’s been “nearly ready” for months.',
    },
    cta: 'Let’s fix that',
  },

  work: {
    title: [{ text: 'Then the systems' }, { text: 'behind the site.', chrome: true }],
    link: 'Talk through yours',
    crm: {
      title: 'Sales CRM',
      body: 'One board for every lead, follow-up and deal. Built around your stages and your reports, not someone else’s idea of them.',
      features: ['Lead capture', 'Follow-ups', 'Reports', 'Roles'],
      demo: {
        nav: ['Pipeline', 'Contacts', 'Tasks', 'Reports', 'Team', 'Settings'],
        search: 'Search deals, people, notes',
        newDeal: 'New deal',
        user: 'RK',
        kpis: [
          { label: 'Open deals', value: '48' },
          { label: 'Won this month', value: '12' },
          { label: 'Follow-ups due', value: '7' },
          { label: 'Avg. first reply', value: '2h 14m' },
        ],
        columns: [
          {
            name: 'New',
            count: 6,
            deals: [
              { name: 'Meridian Freight', note: 'Website enquiry', action: 'Call today', owner: 'AS' },
              { name: 'Harbour Dental', note: 'Referral', action: 'Send intro', owner: 'RK' },
              { name: 'Northfield Schools', note: 'Trade fair', action: 'Qualify', owner: 'MJ' },
            ],
          },
          {
            name: 'Contacted',
            count: 9,
            deals: [
              { name: 'Kite & Co. Retail', note: 'Demo booked Thu', action: 'Demo', owner: 'AS' },
              { name: 'Alder Clinics', note: 'Waiting on reply', action: 'Nudge Fri', owner: 'MJ' },
              { name: 'Brightwater Hotels', note: 'Second call done', action: 'Pricing', owner: 'RK' },
            ],
          },
          {
            name: 'Proposal',
            count: 5,
            deals: [
              { name: 'Orchard Logistics', note: 'Proposal sent Mon', action: 'Follow up', owner: 'RK' },
              { name: 'Summit Academy', note: 'Terms agreed', action: 'Signed', owner: 'AS', won: true, moving: true },
              { name: 'Lumen Interiors', note: 'Revising scope', action: 'Revise', owner: 'MJ' },
            ],
          },
          {
            name: 'Won',
            count: 12,
            deals: [{ name: 'Pine Street Foods', note: 'Onboarding', action: 'Signed', owner: 'MJ', won: true }],
            slot: true,
          },
        ],
      },
    },
    lms: {
      title: 'Learning platform',
      body: 'Courses, batches, quizzes and certificates in one place. For institutes that sell courses and companies that train their own people.',
      features: ['Video lessons', 'Quizzes', 'Progress', 'Certificates'],
      demo: {
        crumb: 'Finance for managers  /  Module 3',
        title: 'Reading a balance sheet',
        time: { now: '12:48', total: '20:31' },
        tabs: ['Notes', 'Resources', 'Discussion'],
        module: { name: 'Module 3', progress: '5 of 8 lessons' },
        lessons: [
          { title: 'Why the numbers matter', length: '8m', state: 'done' },
          { title: 'Assets and liabilities', length: '14m', state: 'done' },
          { title: 'Working capital', length: '11m', state: 'done' },
          { title: 'Equity, explained', length: '9m', state: 'done' },
          { title: 'Reading a balance sheet', length: '20m', state: 'now' },
          { title: 'Spotting warning signs', length: '16m', state: 'todo' },
          { title: 'Worked example', length: '18m', state: 'todo' },
          { title: 'Module quiz', length: '10 Qs', state: 'todo' },
        ],
        certificate: { title: 'Certificate', note: 'Unlocks after the quiz' },
      },
    },
    apps: {
      title: 'Android & iOS apps',
      body: 'The same product on both platforms, each one behaving the way its users expect. Designed, built, tested on real devices and published to both stores.',
      features: ['Play Store', 'App Store', 'Push', 'Offline'],
      demo: {
        clock: '9:41',
        title: 'Today',
        segments: ['Day', 'Week', 'Month'],
        summary: { label: 'Visits scheduled', value: '3 of 5 done' },
        visits: [
          { time: '09:30', title: 'Site visit', client: 'Orchard Logistics', done: true },
          { time: '11:00', title: 'Installation', client: 'Alder Clinics', done: true },
          { time: '14:30', title: 'Follow-up call', client: 'Harbour Dental', done: false },
          { time: '16:00', title: 'Handover', client: 'Kite & Co. Retail', done: false },
        ],
        android: { label: 'Android', tabs: ['Today', 'Jobs', 'Profile'] },
        ios: { label: 'iOS', tabs: ['Today', 'Jobs', 'Inbox', 'Profile'] },
      },
    },
  },

  compare: {
    title: [{ text: 'Buy it off the shelf,' }, { text: 'or have it built?', chrome: true }],
    lede: 'Sometimes buying is the right call, and we’ll say so. This is how we help clients decide.',
    caption: 'Off-the-shelf software compared with software built by FY Technologies',
    rowHeader: 'Question',
    options: [
      { no: 'Option 1', name: 'Off-the-shelf', desc: 'Ready today. Made for everyone, so fitted to no one.' },
      { no: 'Option 2', name: 'Built by FY', desc: 'Slower to start. Shaped around how you already work.' },
    ],
    rows: [
      { label: 'Up and running', a: 'The same day', b: 'In weeks, released in stages' },
      { label: 'How it fits', a: 'You bend your process to suit the tool', b: 'The tool is built around your process' },
      { label: 'What you pay', a: 'A fee per user, every month, for as long as you use it', b: 'One build cost, then hosting and upkeep' },
      { label: 'Your data', a: 'Sits with the vendor, on the vendor’s terms', b: 'Yours. Your database, your exports, your rules' },
      { label: 'Changes', a: 'You wait for the vendor’s roadmap', b: 'You ask, and it ships in the next release' },
      {
        label: 'Best for',
        a: 'Standard needs, and teams still finding their process',
        b: 'Teams whose process is the advantage, or who have outgrown the workarounds',
      },
    ],
    link: 'Not sure which one you are? Ask us',
  },

  services: {
    title: [{ text: 'Stop stitching together' }, { text: 'tools that were never' }, { text: 'meant to talk.', chrome: true }],
    items: [
      {
        slug: 'website-development',
        name: 'Website Development',
        briefValue: 'Website',
        cell: { tag: 'Web', label: 'Website Development', blurb: 'Sites and stores that turn visits into enquiries' },
        summary:
          'Company sites, landing pages and online stores. Quick to load, easy for your own team to update, and built to turn a visit into an enquiry.',
        seo: {
          title: 'Website Development Services',
          description:
            'Custom website development by FY Technologies: company sites, landing pages and online stores that load fast, rank well and turn visits into enquiries.',
        },
        hero: {
          title: [{ text: 'Website development' }, { text: 'that brings the work in.', chrome: true }],
          lede: 'Company sites, landing pages and online stores, designed from a blank page and built to load fast, be found on search and turn a visit into an enquiry.',
        },
        includes: [
          { title: 'Designed from scratch', body: 'No themes. Every page is designed around your content and the one thing you want a visitor to do next.' },
          { title: 'Content you can edit', body: 'A simple admin panel, so your team can change text, images and pages without calling a developer.' },
          { title: 'Built to be found', body: 'Clean markup, fast pages, sitemaps and structured data, so search engines can read the site properly.' },
          { title: 'Online stores', body: 'Product catalogues, carts, payment gateways and order emails for businesses that sell online.' },
          { title: 'Forms that reach someone', body: 'Enquiry forms wired into your inbox or your CRM, so a lead never sits unread.' },
          { title: 'Hosting and upkeep', body: 'Domain, hosting, SSL, backups and updates handled, with someone to call when something needs changing.' },
        ],
        fit: [
          'Your current site looks dated or is slow on phones',
          'Nobody on your team can update it',
          'It gets visits but very few enquiries',
          'You are launching a new business or product',
        ],
        faq: [
          { q: 'Can you redesign our existing website?', a: 'Yes. We review what is there, keep what works, and move your content and search rankings across with care so the new site does not start from zero.' },
          { q: 'Will we be able to update the site ourselves?', a: 'Yes. Every site comes with an admin panel and a walkthrough, so you can edit pages, add posts and swap images without touching code.' },
          { q: 'Do you handle hosting and domains?', a: 'We can. We set up hosting, the domain, SSL and backups in your name, or work with the hosting you already have.' },
        ],
      },
      {
        slug: 'crm-development',
        name: 'CRM Development',
        briefValue: 'CRM',
        cell: { tag: 'Sales', label: 'CRM Development', blurb: 'Leads, follow-ups and reports in one place' },
        summary:
          'Somewhere in your business a spreadsheet is doing a CRM’s job. We replace it with one place for leads, follow-ups and reports, laid out the way your sales team already works.',
        seo: {
          title: 'Custom CRM Development Services',
          description:
            'Custom CRM development by FY Technologies. One system for leads, follow-ups, deals and reports, built around the way your sales team already works.',
        },
        hero: {
          title: [{ text: 'CRM development' }, { text: 'built around how you sell.', chrome: true }],
          lede: 'A custom CRM that puts leads, follow-ups, deals and reports in one place, with stages and screens that match the way your team already works.',
        },
        includes: [
          { title: 'Lead capture', body: 'Leads from your website, calls, campaigns and old spreadsheets land in one list, with nothing typed twice.' },
          { title: 'A pipeline in your words', body: 'Stages named and ordered for your sales process, so the board reads the way your team talks.' },
          { title: 'Follow-ups and reminders', body: 'Every lead has an owner and a next step. Missed follow-ups show up before the customer notices.' },
          { title: 'Roles and permissions', body: 'Sales staff see their own deals, managers see the team, and admins control who can change what.' },
          { title: 'Reports that answer questions', body: 'Conversion, response time and revenue by source, on a dashboard instead of a month-end spreadsheet.' },
          { title: 'Integrations', body: 'Connected to your website, email and the other tools you already use, so data moves without copy and paste.' },
        ],
        fit: [
          'Leads live in spreadsheets, inboxes and people’s heads',
          'Follow-ups get missed when someone is on leave',
          'You pay per seat for features nobody uses',
          'Managers cannot see the pipeline without asking',
        ],
        faq: [
          { q: 'Can you move our data from spreadsheets or another CRM?', a: 'Yes. We clean and import your existing contacts, deals and history as part of the build, so the team starts with everything in place.' },
          { q: 'Can it connect to our website and other tools?', a: 'Usually, yes. We look at what each tool offers and connect them, so a website enquiry or a payment appears in the CRM on its own.' },
          { q: 'Is a custom CRM worth it for a small team?', a: 'Not always. If a standard tool fits how you work, we will say so. Custom pays off when your process is unusual or per-user fees keep growing.' },
        ],
      },
      {
        slug: 'lms-development',
        name: 'LMS Development',
        briefValue: 'LMS',
        cell: { tag: 'Learning', label: 'LMS Development', blurb: 'Courses, quizzes and certificates' },
        summary:
          'Courses, batches, live classes, quizzes and certificates on a platform that carries your name. For institutes that sell courses and companies that train their own people.',
        seo: {
          title: 'LMS Development Services',
          description:
            'Custom LMS development by FY Technologies. A learning platform with courses, batches, live classes, quizzes and certificates under your own brand.',
        },
        hero: {
          title: [{ text: 'LMS development' }, { text: 'for courses under your name.', chrome: true }],
          lede: 'A learning platform for institutes that sell courses and companies that train their own people. Lessons, batches, quizzes and certificates in one place.',
        },
        includes: [
          { title: 'Courses and lessons', body: 'Video, documents and downloads arranged into modules, with the order and pacing you decide.' },
          { title: 'Batches and live classes', body: 'Scheduled batches, live sessions and attendance, for teaching that runs on a timetable.' },
          { title: 'Quizzes and assignments', body: 'Question banks, timed tests and auto-marking, with manual review where a human needs to grade.' },
          { title: 'Progress and certificates', body: 'Learners see how far they have come, and certificates are issued when the requirements are met.' },
          { title: 'Enrolment and payments', body: 'Sell courses online with payment gateways, coupons and invoices, or enrol staff in bulk.' },
          { title: 'Admin and reports', body: 'See who enrolled, who finished and where learners drop off, from one dashboard.' },
        ],
        fit: [
          'You teach over video calls and shared drives',
          'You want to sell courses under your own brand',
          'You need proof that staff completed their training',
          'A marketplace takes a cut of every sale you make',
        ],
        faq: [
          { q: 'Can learners use it on their phones?', a: 'Yes. The platform works in any mobile browser, and we can build companion Android and iOS apps when learners need offline access or notifications.' },
          { q: 'Can we sell courses and take payments?', a: 'Yes. We connect a payment gateway and handle pricing, coupons, invoices and access, so a learner can pay and start in one sitting.' },
          { q: 'Can you move our existing course content across?', a: 'Yes. Videos, documents and question banks can be migrated, and we set up the course structure with you before launch.' },
        ],
      },
      {
        slug: 'android-app-development',
        name: 'Android App Development',
        briefValue: 'Android app',
        cell: { tag: 'Android', label: 'Android Apps', blurb: 'Built for the phones people really own' },
        summary:
          'Apps that hold up on the phones your customers really own, not only this year’s flagship. Tested across screen sizes and published to the Play Store.',
        seo: {
          title: 'Android App Development Services',
          description:
            'Android app development by FY Technologies. Apps designed for Android, tested on real devices, built to work on weak networks and published to the Play Store.',
        },
        hero: {
          title: [{ text: 'Android app development' }, { text: 'for the phones people own.', chrome: true }],
          lede: 'Android apps designed for the platform, tested on a range of real devices and published to the Play Store, with the backend and admin panel to run them.',
        },
        includes: [
          { title: 'Designed for Android', body: 'Navigation, gestures and layouts that behave the way Android users expect, on every screen size.' },
          { title: 'Tested on real devices', body: 'Checked on budget and flagship phones and on older Android versions, not just an emulator.' },
          { title: 'Works on weak networks', body: 'Offline storage and background sync, so the app stays useful when the signal drops.' },
          { title: 'Push notifications', body: 'Order updates, reminders and alerts that reach the right user at the right moment.' },
          { title: 'Backend and admin panel', body: 'The API, database and dashboard behind the app, so your team can manage what users see.' },
          { title: 'Play Store release', body: 'Store listing, screenshots, review and staged rollout handled, followed by regular updates.' },
        ],
        fit: [
          'Most of your customers are on Android',
          'Field staff need a tool that works offline',
          'Your web app needs a place on the home screen',
          'An existing app has poor reviews and needs rescuing',
        ],
        faq: [
          { q: 'Do you publish the app to the Play Store?', a: 'Yes. We prepare the listing, handle the review process and publish under your developer account, so the app stays yours.' },
          { q: 'Can you build the iOS version too?', a: 'Yes. We build for both platforms and usually release them together. See our iOS app development service for details.' },
          { q: 'Can you take over an app someone else built?', a: 'Often, yes. We review the code first and tell you plainly whether it is better to fix it or rebuild it.' },
        ],
      },
      {
        slug: 'ios-app-development',
        name: 'iOS App Development',
        briefValue: 'iOS app',
        cell: { tag: 'iOS', label: 'iOS Apps', blurb: 'For iPhone and iPad, through App Store review' },
        summary:
          'iPhone and iPad apps that feel like they belong on the device. We take them through App Store review, so the launch date doesn’t slip on a rejection.',
        seo: {
          title: 'iOS App Development Services',
          description:
            'iOS app development by FY Technologies. iPhone and iPad apps designed for the platform, tested through TestFlight and taken through App Store review.',
        },
        hero: {
          title: [{ text: 'iOS app development' }, { text: 'for iPhone and iPad.', chrome: true }],
          lede: 'iPhone and iPad apps that feel at home on the device, tested with your team through TestFlight and taken through App Store review by us.',
        },
        includes: [
          { title: 'Designed for iOS', body: 'Layouts, gestures and controls that follow the platform, so the app feels familiar from the first tap.' },
          { title: 'iPhone and iPad', body: 'One app that adapts properly to both, including larger layouts for counter and field use on iPad.' },
          { title: 'Apple services', body: 'Sign in with Apple, Apple Pay, push notifications and in-app purchases, set up to Apple’s rules.' },
          { title: 'TestFlight builds', body: 'Your team installs and tries each build on their own phones before anything goes public.' },
          { title: 'App Store review', body: 'We prepare the submission, answer the reviewer and fix what they flag until it is approved.' },
          { title: 'Updates each year', body: 'When Apple ships a new iOS version or device, the app is checked and updated to match.' },
        ],
        fit: [
          'Your customers lean towards iPhone',
          'You need an iPad app for the counter or the field',
          'Your app was rejected in App Store review',
          'The Android app exists and iOS is next',
        ],
        faq: [
          { q: 'Do you handle App Store submission?', a: 'Yes. We prepare the listing and screenshots, submit the build and deal with review feedback until the app is live.' },
          { q: 'Do we need our own Apple Developer account?', a: 'Yes, and we help you set it up. Publishing under your own account means you own the listing, the reviews and the customers.' },
          { q: 'Can one build cover both iPhone and Android?', a: 'For many business apps, yes. One shared codebase can serve both. Where an app leans heavily on device features, we build each natively.' },
        ],
      },
    ],
  },

  servicePage: {
    services: 'Services',
    includesTitle: [{ text: 'What’s' }, { text: 'included.', chrome: true }],
    fitTitle: [{ text: 'A good fit' }, { text: 'when.', chrome: true }],
    faqTitle: [{ text: 'Questions we' }, { text: 'hear first.', chrome: true }],
    relatedTitle: [{ text: 'Often built' }, { text: 'alongside it.', chrome: true }],
    allServices: 'All services',
  },

  process: {
    title: [{ text: 'From first call' }, { text: 'to live product,' }, { text: 'in five steps.', chrome: true }],
    steps: [
      {
        label: 'Discovery',
        title: 'We learn the business before the brief.',
        body: 'A call or two with the people who will use the thing. Who does what today, where it breaks, and what a good result looks like. Nothing gets designed until that’s clear.',
      },
      {
        label: 'Scope',
        title: 'You get a plan with a price on it.',
        body: 'A written scope covering screens, features, timeline and cost. It’s split into releases so the most useful part reaches you first.',
      },
      {
        label: 'Design',
        title: 'You click through it before we build it.',
        body: 'Clickable prototypes of the real screens. Moving a button costs minutes at this stage and days once it’s code, so this is where we argue about it.',
      },
      {
        label: 'Build',
        title: 'Working software you can open, early.',
        body: 'We build in short rounds and share a link at the end of each. You follow progress on a real screen or a real phone, not in a status report.',
      },
      {
        label: 'Launch & support',
        title: 'We ship it, then stay on.',
        body: 'Hosting, domains, Play Store and App Store submissions are handled. After launch we fix, update and extend it as the business changes.',
      },
    ],
  },

  proof: {
    ghost: 'FY',
    lead: [{ text: 'One team.' }, { text: 'Four kinds of software.', chrome: true }],
    body: 'Websites, CRMs, learning platforms and mobile apps. Designed, built and looked after by the same people.',
    stats: [
      { value: '4', label: 'Things we build', body: 'Websites, CRMs, learning platforms and mobile apps.' },
      { value: '2', label: 'Mobile platforms', body: 'Android and iOS, designed and released together.' },
      { value: '1', label: 'Team', body: 'Design, development and support under one roof.' },
      { value: '0', label: 'Templates', body: 'Every screen is designed for the job it has to do.' },
    ],
  },

  why: {
    title: [{ text: 'Why teams hand' }, { text: 'us the build.', chrome: true }],
    tiles: [
      {
        title: 'One team for the whole thing.',
        body: 'Website, backend, CRM and apps, built by people who sit together. No handoffs between vendors, and nobody to blame but us.',
      },
      {
        title: 'You own what we build.',
        body: 'Source code, designs, store accounts and data sit in your name. If you ever move on, all of it moves with you.',
      },
      {
        title: 'Plain talk, written scope.',
        body: 'You see the plan and the price before any work begins. If something has to change along the way, you hear it from us first, with the reason.',
      },
      {
        title: 'Launch is the midpoint.',
        body: 'Software needs looking after. New phones come out, operating systems change, and your team has better ideas once they’re using it. We stay for all of that.',
      },
    ],
    log: {
      command: 'release',
      version: 'v2.4.0',
      rows: [
        { label: 'tests passed', status: '312 / 312' },
        { label: 'web build', status: 'done' },
        { label: 'android build', status: 'done' },
        { label: 'ios build', status: 'done' },
        { label: 'database migrated', status: 'done' },
        { label: 'deployed to production', status: 'live' },
        { label: 'monitoring', status: 'all clear' },
      ],
    },
  },

  faq: {
    title: [{ text: 'Questions we' }, { text: 'hear first.', chrome: true }],
    items: [
      {
        q: 'How long does a project take?',
        a: 'It depends on the scope. A company website is usually the quickest thing we build. A CRM, an LMS or a mobile app takes longer and ships in stages, so you are using the first part while we build the next. You get a timeline in writing before work starts.',
      },
      {
        q: 'How much will it cost?',
        a: 'We price against a written scope, not a guess. After a discovery call you get a quote broken down by release, so you can see what each part costs and choose what to build first.',
      },
      {
        q: 'Do you build for both Android and iOS?',
        a: 'Yes. We build for both and release them together where that makes sense. For many business apps one shared codebase covers both platforms, which keeps cost and upkeep down. Where an app leans heavily on device features, we build it natively for each.',
      },
      {
        q: 'We already have a system. Can you work with it?',
        a: 'Usually, yes. We can connect to the software you already use, move your data into something new, or take over a build another team started. We look at what is there before recommending anything.',
      },
      {
        q: 'Who owns the code and the data?',
        a: 'You do. The source code, the designs, the hosting and store accounts, and all the data belong to you and sit in your name.',
      },
      {
        q: 'What happens after launch?',
        a: 'We stay on for support. That covers fixes, security and operating system updates, performance checks and new features as you need them. You deal with the same team that built it.',
      },
    ],
  },

  cta: {
    title: [{ text: 'Got something' }, { text: 'that needs' }, { text: 'building?', chrome: true }],
    lede: 'Tell us what you have in mind. We’ll come back with questions, a rough plan and an honest view of what it will take.',
    secondary: 'Email us instead',
  },

  footer: {
    line: 'Websites, CRMs, learning platforms and mobile apps. Designed, built and looked after by one team.',
    columns: [
      {
        title: 'Services',
        links: [
          { label: 'Website Development', href: '/services/website-development' },
          { label: 'CRM Development', href: '/services/crm-development' },
          { label: 'LMS Development', href: '/services/lms-development' },
          { label: 'Android Apps', href: '/services/android-app-development' },
          { label: 'iOS Apps', href: '/services/ios-app-development' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'What we build', href: '/#build' },
          { label: 'Buy or build', href: '/#compare' },
          { label: 'Process', href: '/#process' },
          { label: 'Why FY', href: '/#why' },
          { label: 'FAQ', href: '/#faq' },
        ],
      },
      {
        title: 'Contact',
        links: [{ label: 'Start a project', href: '/#contact', brief: true }],
      },
    ],
    copyright: 'FY Technologies. All rights reserved.',
  },

  brief: {
    title: 'Tell us what needs building.',
    sub: 'A few lines is plenty. We’ll reply with questions and next steps.',
    needLabel: 'What do you need?',
    needs: ['Website', 'CRM', 'LMS', 'Android app', 'iOS app', 'Not sure yet'],
    name: 'Your name',
    email: 'Email',
    company: 'Company',
    optional: 'optional',
    message: 'About the project',
    submit: 'Send brief',
    sending: 'Sending…',
    close: 'Close',
    invalid: 'Please add your name, a valid email and a line about the project.',
    sent: 'Thanks. Your brief is with us and we’ll reply soon.',
    mailFallback: 'Your email app should open with the brief filled in. If it doesn’t, write to',
    failed: 'That didn’t go through. Please try again, or write to',
    subject: 'Project brief',
  },

  notFound: {
    seoTitle: 'Page not found',
    title: [{ text: 'That page' }, { text: 'isn’t here.', chrome: true }],
    body: 'The link may be old, or the page may have moved. The home page has everything we build.',
    cta: 'Back to home',
  },
};
