import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Layers,
  Smartphone,
} from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import FinalCtaSection from '../components/FinalCtaSection';

interface AppCategory {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

const WHAT_WE_BUILD: AppCategory[] = [
  {
    number: '01',
    title: 'Booking and customer apps',
    description:
      'Let regulars book appointments, manage schedules, and get reminders straight from their phone.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_e4a87842962a22f0__3__6e37845d.jpeg',
    imageWidth: 960,
    imageHeight: 960,
    imageAlt:
      'Illustration of a customer tapping a date and time slot on a smartphone booking calendar with notification alerts',
  },
  {
    number: '02',
    title: 'Team and field apps',
    description:
      'Job sheets, checklists, photos, and sign-offs for crews working on site or on the road.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_e4a87842962a22f0__2__4e0b1ff7.jpeg',
    imageWidth: 960,
    imageHeight: 960,
    imageAlt:
      'Illustration of a field worker holding a rugged tablet displaying a job checklist, camera option, location pin and sign-off signature',
  },
  {
    number: '03',
    title: 'Client portals',
    description:
      'A private login where clients track progress, download files, and approve work cleanly.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_e4a87842962a22f0__1__b2d98027.jpeg',
    imageWidth: 960,
    imageHeight: 960,
    imageAlt:
      'Illustration of a person using a password-protected client portal to track project progress and download files',
  },
  {
    number: '04',
    title: 'Store and ordering apps',
    description:
      'Fast repeat ordering, saved carts, and push alerts for shops, wholesalers, and hospitality.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_e4a87842962a22f0_65b50ae2.jpeg',
    imageWidth: 960,
    imageHeight: 960,
    imageAlt:
      'Illustration of a person tapping a smartphone ordering app with a shopping cart, repeat order arrows and delivery boxes',
  },
  {
    number: '05',
    title: 'Internal tools',
    description:
      'Custom workflows that replace messy spreadsheets, paper forms, and double-handling.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_91afc4d79af367cd_8f5b3088.jpeg',
    imageWidth: 960,
    imageHeight: 720,
    imageAlt:
      'Illustration of a person replacing a tall stack of paper binders and folders with a clean dashboard on a tablet',
  },
  {
    number: '06',
    title: 'AI-powered apps',
    description:
      'Built-in voice, chat, intake triage, or smart summaries connected directly to your tools.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_91afc4d79af367cd__2__3ba74d9e.jpeg',
    imageWidth: 960,
    imageHeight: 720,
    imageAlt:
      'Illustration of a smartphone app connecting voice waveforms, calls, messages and notifications through an AI hub',
  },
];

const CROSS_PLATFORM_REASONS = [
  {
    title: 'One build',
    description:
      'We write and test one shared codebase instead of building three separate apps from scratch.',
  },
  {
    title: 'Lower cost',
    description:
      'You avoid paying twice for separate iOS and Android teams, keeping fixed pricing realistic.',
  },
  {
    title: 'One set of updates',
    description:
      'When you add a feature or fix a detail, iPhone, Android, and web all update together.',
  },
  {
    title: 'Same experience everywhere',
    description:
      'Your customers and staff get the same fast, familiar layout no matter what device they pick up.',
  },
];

const APP_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Free call',
    description: 'Walk us through what the app needs to do and who will use it.',
  },
  {
    number: '02',
    title: 'Fixed quote in writing',
    description: 'You get a written scope, fixed price, and clear timeline before any work starts.',
  },
  {
    number: '03',
    title: 'Clickable prototype',
    description: 'Test real screens within 5 business days so we nail the flow before full build.',
  },
  {
    number: '04',
    title: 'Build and test on real phones',
    description: 'We build the app, wire your data and logins, and test on real iPhones and Androids.',
  },
  {
    number: '05',
    title: 'Launch on App Store and Google Play',
    description: 'We prepare listings, handle store submissions, and publish to web and app stores.',
  },
  {
    number: '06',
    title: 'Handover of code, accounts and logins',
    description: 'Every repository, developer account, and password sits cleanly in your name.',
  },
];

interface AppPlan {
  name: string;
  prefix?: string;
  price: string;
  timeline: string;
  subline?: string;
  highlighted?: boolean;
  description: string;
  features: string[];
  cta: string;
}

const APP_PLANS: AppPlan[] = [
  {
    name: 'App Prototype',
    price: '$490',
    timeline: '5 business days',
    subline: 'Credited in full if you build with us',
    description: 'A clickable version of your app to test with customers or your team before committing.',
    features: [
      'Key screens designed & linked',
      'Test on your phone or browser',
      'Fixed build quote included',
      '$490 credited in full to your build',
    ],
    cta: 'Start with a prototype',
  },
  {
    name: 'Simple App',
    prefix: 'from',
    price: '$3,500',
    timeline: '4 to 6 weeks',
    description: 'Focused apps with clean core screens, user logins, and one main workflow.',
    features: [
      'iPhone, Android and web included',
      'User accounts & core screens',
      'Push notifications or email alerts',
      'Store submission & full code handover',
    ],
    cta: 'Book a free app call',
  },
  {
    name: 'Standard App',
    prefix: 'from',
    price: '$7,500',
    timeline: '8 to 10 weeks',
    highlighted: true,
    description: 'Booking, ordering, client portals, or field apps with payments and admin tools.',
    features: [
      'Everything in Simple App',
      'Payments, bookings or custom portal',
      'Admin dashboard & data sync',
      'App Store & Google Play release',
    ],
    cta: 'Book a free app call',
  },
  {
    name: 'Custom App',
    prefix: 'from',
    price: '$15,000',
    timeline: 'Agreed in writing',
    description: 'Larger platforms, multi-role workflows, custom integrations, or AI features.',
    features: [
      'Custom integrations & permissions',
      'AI features or live workflows',
      'Dedicated milestone schedule',
      'Full source code & account ownership',
    ],
    cta: 'Request a scope call',
  },
];

const APP_CARE_PLANS = [
  {
    name: 'Basic',
    price: '$149/mo',
    description: 'OS updates, store compliance checks, backups, uptime monitoring, and security patches.',
  },
  {
    name: 'Plus',
    price: '$299/mo',
    description: 'Everything in Basic plus monthly feature tweaks, content updates, and priority support.',
  },
];

const APP_FAQS = [
  {
    question: 'Do I own the code and store accounts?',
    answer:
      'Yes, 100%. Your Apple Developer account, Google Play Console, hosting, and source code repository sit in your name from day one, and we hand over every login at launch.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Clickable prototypes are ready in 5 business days. Simple apps take 4 to 6 weeks, Standard apps take 8 to 10 weeks, and Custom builds have a timeline agreed in writing upfront.',
  },
  {
    question: 'Do I need an app or is a website enough?',
    answer:
      "If customers just need to find you, read your services, and call or enquire, a website is better and cheaper. An app makes sense when users log in regularly, book repeatedly, work in the field, or need phone notifications. We'll tell you honestly on a free call.",
  },
  {
    question: 'Who handles App Store approval?',
    answer:
      'We prepare the screenshots, store descriptions, privacy checks, and builds, and manage the submission and review replies on both Apple App Store and Google Play using your store accounts.',
  },
  {
    question: 'What if I need changes after launch?',
    answer:
      'You can pick an optional Care plan (Basic $149/mo or Plus $299/mo, first month free, cancel any month) for ongoing updates and OS maintenance, request one-off changes anytime, or hand the codebase to any developer.',
  },
];

export default function Apps() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    const prevTitle = document.title;
    const pageTitle = 'Cross-Platform Apps for iPhone, Android & Web | Nexamor';
    const pageDescription =
      'One app built in Australia for iPhone, Android and web from a single codebase. Clickable prototype $490, Simple apps from $3,500, full code ownership.';
    const origin = window.location.origin;
    const canonicalUrl = `${origin}/apps`;
    const ogImageUrl = `${origin}/assets/aistudio/Screenshot_2026-11-15_at_9.25.41_PM_ce07e15e.png`;

    document.title = pageTitle;

    const createdTags: HTMLElement[] = [];
    const restoredAttrs: { el: Element; attr: string; prev: string | null }[] = [];

    const setMeta = (
      selector: string,
      createTag: () => HTMLMetaElement | HTMLLinkElement,
      attr: string,
      value: string
    ) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = createTag();
        document.head.appendChild(el);
        createdTags.push(el as HTMLElement);
      } else {
        restoredAttrs.push({ el, attr, prev: el.getAttribute(attr) });
      }
      el.setAttribute(attr, value);
    };

    const createMeta = (key: 'name' | 'property', keyVal: string) => {
      const m = document.createElement('meta');
      m.setAttribute(key, keyVal);
      return m;
    };

    setMeta(
      'meta[name="description"]',
      () => createMeta('name', 'description'),
      'content',
      pageDescription
    );
    setMeta(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement('link');
        l.setAttribute('rel', 'canonical');
        return l;
      },
      'href',
      canonicalUrl
    );
    setMeta(
      'meta[property="og:type"]',
      () => createMeta('property', 'og:type'),
      'content',
      'website'
    );
    setMeta(
      'meta[property="og:title"]',
      () => createMeta('property', 'og:title'),
      'content',
      pageTitle
    );
    setMeta(
      'meta[property="og:description"]',
      () => createMeta('property', 'og:description'),
      'content',
      pageDescription
    );
    setMeta(
      'meta[property="og:url"]',
      () => createMeta('property', 'og:url'),
      'content',
      canonicalUrl
    );
    setMeta(
      'meta[property="og:image"]',
      () => createMeta('property', 'og:image'),
      'content',
      ogImageUrl
    );
    setMeta(
      'meta[name="twitter:title"]',
      () => createMeta('name', 'twitter:title'),
      'content',
      pageTitle
    );
    setMeta(
      'meta[name="twitter:description"]',
      () => createMeta('name', 'twitter:description'),
      'content',
      pageDescription
    );

    const jsonLdData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: pageTitle,
          description: pageDescription,
          breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
          mainEntity: { '@id': `${canonicalUrl}#faq` },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${origin}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Apps',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Organization',
          '@id': `${origin}/#organization`,
          name: 'Nexamor',
          url: origin,
          logo: ogImageUrl,
          telephone: '+61435758455',
          email: 'nexamorau@gmail.com',
          founder: {
            '@type': 'Person',
            name: 'Danesh',
          },
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'AU',
          },
          areaServed: 'Australia',
        },
        {
          '@type': 'OfferCatalog',
          '@id': `${canonicalUrl}#catalog`,
          name: 'Cross-Platform App Pricing',
          itemListElement: [
            {
              '@type': 'Offer',
              price: '490',
              priceCurrency: 'AUD',
              itemOffered: {
                '@type': 'Service',
                name: 'App Prototype',
                description:
                  'Clickable prototype in 5 business days, credited in full if you build with us.',
              },
            },
            {
              '@type': 'Offer',
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: '3500',
                priceCurrency: 'AUD',
              },
              itemOffered: {
                '@type': 'Service',
                name: 'Simple App',
                description: 'Cross-platform app for iPhone, Android and web in 4 to 6 weeks.',
              },
            },
            {
              '@type': 'Offer',
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: '7500',
                priceCurrency: 'AUD',
              },
              itemOffered: {
                '@type': 'Service',
                name: 'Standard App',
                description:
                  'Booking, ordering, portal or field app for iPhone, Android and web in 8 to 10 weeks.',
              },
            },
            {
              '@type': 'Offer',
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: '15000',
                priceCurrency: 'AUD',
              },
              itemOffered: {
                '@type': 'Service',
                name: 'Custom App',
                description: 'Custom cross-platform app with tailored workflows and integrations.',
              },
            },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: APP_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };

    const existingScript = document.getElementById('apps-jsonld');
    if (existingScript) existingScript.remove();

    const script = document.createElement('script');
    script.id = 'apps-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLdData);
    document.head.appendChild(script);

    return () => {
      document.title = prevTitle;
      script.remove();
      createdTags.forEach((tag) => tag.remove());
      restoredAttrs.forEach(({ el, attr, prev }) => {
        if (prev === null) {
          el.removeAttribute(attr);
        } else {
          el.setAttribute(attr, prev);
        }
      });
    };
  }, []);

  return (
    <div className="bg-bg text-text">
      {/* 1. HERO */}
      <section
        id="hero"
        className="w-full bg-bg py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-12"
      >
        <div className="section-container">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="text-left"
          >
            <p className="eyebrow">APPS</p>
            <h1
              className="mt-5 max-w-4xl font-display text-[2.5rem] font-extrabold tracking-[-0.04em] leading-[1.03] text-text sm:text-6xl lg:text-[4.25rem]"
              style={{ textWrap: 'balance' }}
            >
              One app. iPhone, Android and web.
            </h1>
            <p className="mt-6 max-w-[640px] text-base leading-relaxed text-muted sm:text-lg">
              Cross-platform apps built from one codebase, so it costs less and ships faster. Built
              in Australia, and you own the code.
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link
                to="/start#call"
                className="group inline-flex items-center justify-center gap-2 rounded-button bg-btn-primary-bg px-6 py-3.5 text-sm font-medium text-btn-primary-text whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              >
                <span>Book a free app call</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href="#app-pricing"
                className="inline-flex items-center justify-center rounded-button border border-border bg-surface px-6 py-3.5 text-sm font-medium text-text whitespace-nowrap shrink-0 transition-colors hover:border-text hover:bg-surface-alt"
              >
                See pricing
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. THE SHORT ANSWER */}
      <section
        id="quick-answer"
        aria-labelledby="apps-short-answer-heading"
        className="w-full bg-bg pb-16 sm:pb-24 px-5 sm:px-8 lg:px-12"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="mx-auto max-w-3xl rounded-card border border-border bg-surface p-7 sm:p-9 shadow-card">
              <h2
                id="apps-short-answer-heading"
                className="font-display text-xl font-bold tracking-[-0.02em] text-text sm:text-2xl"
              >
                The short answer
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Nexamor builds cross-platform apps that run on iPhone, Android and the web from a
                single codebase. Fixed price in writing, a working version to test early, and you
                own all code and accounts.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 3. WHAT WE BUILD */}
      <section
        id="what-we-build"
        aria-labelledby="what-we-build-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="max-w-2xl">
              <p className="eyebrow">WHAT WE BUILD</p>
              <h2
                id="what-we-build-heading"
                className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Practical apps for customers and teams.
              </h2>
            </div>

            <div className="mt-16 sm:mt-20 space-y-20 sm:space-y-24 lg:space-y-28">
              {WHAT_WE_BUILD.map((card, index) => {
                const textOnLeftDesktop = index % 2 === 0;
                return (
                  <div
                    key={card.title}
                    className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16"
                  >
                    {/* Text: always first on mobile; alternates left/right on desktop */}
                    <div
                      className={`order-1 ${textOnLeftDesktop ? 'lg:order-1' : 'lg:order-2'}`}
                    >
                      <p className="eyebrow">
                        {card.number} · {card.title}
                      </p>
                      <h3
                        className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-text sm:text-4xl lg:text-[2.5rem]"
                        style={{ textWrap: 'balance' }}
                      >
                        {card.title}
                      </h3>
                      <p className="mt-5 text-base leading-relaxed text-muted">
                        {card.description}
                      </p>
                    </div>

                    {/* Illustration: always below text on mobile; alternates right/left on desktop */}
                    <div
                      className={`order-2 flex justify-center ${
                        textOnLeftDesktop ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex aspect-[4/3] w-full max-w-[460px] items-center justify-center">
                        <img
                          src={card.imageSrc}
                          alt={card.imageAlt}
                          width={card.imageWidth}
                          height={card.imageHeight}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="block h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 4. WHY CROSS-PLATFORM */}
      <section
        id="why-cross-platform"
        aria-labelledby="why-cross-platform-heading"
        className="section-shell w-full bg-bg px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-accent shadow-card">
                  <Layers aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                </div>
                <h2
                  id="why-cross-platform-heading"
                  className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Why cross-platform
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Building two separate native apps doubles cost and slows down every change.
                  Modern cross-platform tools run smoothly on Apple, Android, and browsers from one
                  shared build.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {CROSS_PLATFORM_REASONS.map((reason) => (
                  <div
                    key={reason.title}
                    className="rounded-card border border-border bg-surface p-6 shadow-card"
                  >
                    <div className="flex items-center gap-2">
                      <Smartphone
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-4 w-4 shrink-0 text-accent"
                      />
                      <h3 className="font-display text-base font-bold tracking-[-0.015em] text-text">
                        {reason.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {reason.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. PROCESS (6 STEPS) */}
      <section
        id="app-process"
        aria-labelledby="app-process-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="max-w-2xl">
              <p className="eyebrow">HOW IT WORKS</p>
              <h2
                id="app-process-heading"
                className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Six steps from first call to store handover.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {APP_PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex flex-col rounded-card border border-border bg-surface p-7 shadow-card"
                >
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-accent tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-text">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 6. PRICING CARDS & CARE PLANS */}
      <section
        id="app-pricing"
        aria-labelledby="app-pricing-heading"
        className="section-shell scroll-mt-24 w-full bg-bg px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">APP PRICING</p>
              <h2
                id="app-pricing-heading"
                className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Fixed app pricing, agreed in writing.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Start small with a $490 clickable prototype, or go straight to a fixed-price build.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
              {APP_PLANS.map((plan) => {
                const isHighlighted = Boolean(plan.highlighted);

                return (
                  <div
                    key={plan.name}
                    className={`relative flex flex-col rounded-card bg-surface p-7 ${
                      isHighlighted
                        ? 'plan-card-accent border-[1.5px] border-accent shadow-highlight'
                        : 'plan-card border border-border shadow-card'
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-text">
                          {plan.name}
                        </h3>
                        {isHighlighted && (
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent whitespace-nowrap">
                            Most popular
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                        {plan.prefix && (
                          <span className="text-sm font-medium text-muted">{plan.prefix}</span>
                        )}
                        <span className="font-display text-3xl font-extrabold tracking-[-0.04em] leading-none tabular-nums text-text sm:text-4xl">
                          {plan.price}
                        </span>
                      </div>

                      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                        {plan.timeline}
                      </p>

                      {plan.subline && (
                        <p className="mt-2 text-xs font-medium text-text">{plan.subline}</p>
                      )}

                      <p className="mt-4 text-sm leading-relaxed text-muted">
                        {plan.description}
                      </p>
                    </div>

                    <div aria-hidden="true" className="my-6 h-px w-full bg-border" />

                    <ul className="space-y-2.5 text-sm leading-relaxed text-text">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className="mt-1 h-4 w-4 shrink-0 text-accent"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-8">
                      <Link
                        to="/start#call"
                        className={`inline-flex w-full items-center justify-center rounded-button px-5 py-3 text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                          isHighlighted
                            ? 'bg-btn-primary-bg text-btn-primary-text hover:opacity-90'
                            : 'border border-border bg-transparent text-text hover:border-text hover:bg-surface-alt'
                        }`}
                      >
                        {plan.cta}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* App Care Plans */}
            <div className="mt-12 rounded-card border border-border bg-surface p-7 sm:p-9 shadow-card">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-text sm:text-2xl">
                    Optional app care plans
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    First month free, cancel any month.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {APP_CARE_PLANS.map((care) => (
                  <div
                    key={care.name}
                    className="rounded-card border border-border bg-surface-alt p-6"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-lg font-bold tracking-[-0.02em] text-text">
                        {care.name}
                      </span>
                      <span className="font-display text-2xl font-extrabold tracking-[-0.03em] tabular-nums text-text">
                        {care.price}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{care.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-muted sm:text-sm">
              Prices include GST. 50% at the start, 50% at launch. Apple (USD $99 a year) and
              Google (USD $25 once) developer fees are paid to them.
            </p>
          </div>
        </RevealOnScroll>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section
        id="faq"
        aria-labelledby="apps-faq-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="mx-auto max-w-[760px]">
            <h2
              id="apps-faq-heading"
              className="font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
            >
              App questions, answered
            </h2>
            <p className="mt-3 text-[13.5px] text-muted">
              Can&apos;t find your question? Just call or email.
            </p>

            <div className="mt-10 divide-y divide-border border-y border-border">
              {APP_FAQS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                const buttonId = `apps-faq-button-${index}`;
                const panelId = `apps-faq-panel-${index}`;

                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(index)}
                        className="flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left text-base sm:text-lg font-semibold tracking-[-0.01em] text-text transition-colors hover:text-accent cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ease-out ${
                            isOpen ? 'rotate-180 text-text' : 'rotate-0'
                          }`}
                        />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-muted">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 8. FINAL CTA BAND */}
      <FinalCtaSection
        sectionBg="bg-bg"
        crossLinks={[{ label: 'Add an AI receptionist to your app.', to: '/ai' }]}
      />
    </div>
  );
}
