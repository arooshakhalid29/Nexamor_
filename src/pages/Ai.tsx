import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import FinalCtaSection from '../components/FinalCtaSection';

interface FeatureBlock {
  number: string;
  title: string;
  description: string;
  bullets: string[];
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

const FEATURE_BLOCKS: FeatureBlock[] = [
  {
    number: '01',
    title: 'Inbound calls',
    description: 'Every caller gets a calm, helpful answer — day, night, or while you are on a job.',
    bullets: [
      'Answers 24/7',
      'Answers common questions',
      'Books appointments',
      'Texts you a summary',
      'Passes urgent calls to your phone',
    ],
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_91afc4d79af367cd__3__4fdeb0b6.jpeg',
    imageWidth: 960,
    imageHeight: 720,
    imageAlt:
      'Illustration of a tradesperson working on pipes while a smartphone on the workbench answers an incoming call and books an appointment',
  },
  {
    number: '02',
    title: 'Outbound calls',
    description: 'Fast follow-up when a new lead arrives, so quotes do not go cold.',
    bullets: [
      'Follows up new enquiries in minutes',
      'Quote follow-ups',
      'Appointment reminders',
      'Reactivates past customers',
      'Review requests',
    ],
    imageSrc: '/assets/aistudio/Gemini_Generated_Image__20__6c2c0136.jpeg',
    imageWidth: 960,
    imageHeight: 720,
    imageAlt:
      'Illustration of a business owner relaxing with coffee beside a smartphone handling outbound calls, follow-up messages, calendar reminders and review requests',
  },
  {
    number: '03',
    title: 'Less admin',
    description: 'Clean background automations that clear repetitive typing after every job.',
    bullets: [
      'CRM entry',
      'Quotes and invoices',
      'Email sorting',
      'Booking confirmations',
      'Plain-English weekly report',
    ],
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_91afc4d79af367cd__1__f39c7621.jpeg',
    imageWidth: 960,
    imageHeight: 720,
    imageAlt:
      'Illustration of a business owner relaxing with coffee at a desk while quotes, invoices, emails and folders are sorted automatically',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Free 30-minute call',
    description:
      'Tell us how your calls and admin work today, and we agree on what to automate first.',
  },
  {
    number: '02',
    title: 'We build and test it, with a demo you can call',
    description:
      'You call a test number yourself, hear how it handles real questions, and tweak anything until it sounds right.',
  },
  {
    number: '03',
    title: 'Go live, we monitor it, monthly report',
    description:
      'We switch it on with your phone and calendar, keep an eye on calls, and send a plain-English monthly summary.',
  },
];

interface AiPlan {
  name: string;
  priceMain: string;
  priceSuffix?: string;
  setupLine: string;
  description: string;
  highlighted?: boolean;
  features: string[];
}

const CORE_PLANS: AiPlan[] = [
  {
    name: 'AI Receptionist',
    priceMain: '$199',
    priceSuffix: '/mo',
    setupLine: '$490 setup',
    description: 'Answers every inbound call 24/7, books jobs into your calendar, and texts you a summary.',
    features: [
      '24/7 inbound call answering',
      'Appointment booking into your calendar',
      'Instant SMS summary after each call',
      'Urgent call transfer to your mobile',
    ],
  },
  {
    name: 'AI Follow-Up',
    priceMain: '$249',
    priceSuffix: '/mo',
    setupLine: '$490 setup',
    description: 'Calls and messages new enquiries within minutes, chases open quotes, and cuts no-shows.',
    features: [
      'Enquiry follow-up within minutes',
      'Open quote follow-ups',
      'Appointment reminders',
      'Past-customer check-ins & review requests',
    ],
  },
  {
    name: 'Receptionist + Follow-Up',
    priceMain: '$399',
    priceSuffix: '/mo',
    setupLine: '$790 setup',
    highlighted: true,
    description: 'Complete inbound and outbound call handling, working together so no lead slips away.',
    features: [
      'Everything in AI Receptionist',
      'Everything in AI Follow-Up',
      'Shared call history and calendar sync',
      'Priority monitoring and monthly tuning',
    ],
  },
];

const EXTRA_PLANS: AiPlan[] = [
  {
    name: 'AI Admin',
    priceMain: 'From $490',
    priceSuffix: 'per automation',
    setupLine: 'One-off build',
    description: 'Standalone workflows for CRM entry, quotes and invoices, email sorting, or booking confirmations.',
    features: [
      'Built around the tools you already use',
      'CRM, invoicing, and email workflows',
      'Plain-English weekly activity report',
      'You own the workflows and logins',
    ],
  },
  {
    name: 'Full AI System',
    priceMain: 'From $499',
    priceSuffix: '/mo',
    setupLine: 'From $2,500 setup',
    description: 'Inbound receptionist, outbound follow-ups, and custom admin automation tailored to your business.',
    features: [
      'Inbound + outbound voice & SMS',
      'Custom CRM, quoting, and inbox workflows',
      'Dedicated onboarding and live testing',
      'Monthly review and ongoing tuning',
    ],
  },
];

const COMPLIANCE_POINTS = [
  {
    lead: 'Transparent from the first word.',
    detail: "Callers are told clearly that they're speaking to an AI assistant.",
  },
  {
    lead: 'Do Not Call Register respected.',
    detail: 'Outbound calls only reach people who have enquired or agreed to hear from you.',
  },
  {
    lead: 'Australian Privacy Act standards.',
    detail: 'Customer data, transcripts, and call summaries stay in accounts under your control.',
  },
];

const AI_FAQS = [
  {
    question: 'Will it sound like a robot?',
    answer:
      "No. Modern voices have natural phrasing, pacing, and pauses, tuned for Australian callers. Before anything goes live, we give you a demo number to call and test yourself so you can hear it firsthand.",
  },
  {
    question: "What if it can't answer something?",
    answer:
      'It never guesses. If a question is outside its brief or the caller needs a person, it takes their details and texts you immediately, or transfers urgent calls straight to your mobile.',
  },
  {
    question: 'Do I keep my phone number?',
    answer:
      'Yes. You keep your existing business number. Calls can be forwarded when you are busy or after hours, or routed through your AI receptionist full time.',
  },
  {
    question: 'Do I own the setup?',
    answer:
      'Yes. For AI Admin automations, workflows sit in your own accounts and belong to you. For monthly voice plans, you keep all call logs, contacts, and calendar data if you ever cancel.',
  },
  {
    question: 'Can it make outbound calls legally?',
    answer:
      'Yes, when done properly. We configure outbound follow-ups strictly for enquiries who contacted you or opted in, honour opt-outs immediately, respect the Do Not Call Register, and disclose upfront that an AI assistant is calling.',
  },
];

export default function Ai() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    const prevTitle = document.title;
    const pageTitle = 'AI Automation & AI Receptionist for Small Business | Nexamor';
    const pageDescription =
      'AI receptionist, outbound enquiry follow-up, and admin automation for Australian small businesses. From $199/mo, first month free, flat prices in writing.';
    const origin = window.location.origin;
    const canonicalUrl = `${origin}/ai`;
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
              name: 'AI Automation',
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
          '@type': 'Service',
          '@id': `${canonicalUrl}#ai-receptionist`,
          name: 'AI Receptionist',
          description:
            '24/7 inbound AI receptionist that answers common questions, books appointments, texts summaries, and passes urgent calls to your phone.',
          areaServed: 'Australia',
          offers: {
            '@type': 'Offer',
            price: '199',
            priceCurrency: 'AUD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '199',
              priceCurrency: 'AUD',
              unitCode: 'MON',
              billingIncrement: 1,
            },
          },
        },
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#ai-follow-up`,
          name: 'AI Follow-Up',
          description:
            'Outbound AI follow-up for new enquiries, quotes, appointment reminders, review requests, and past customers.',
          areaServed: 'Australia',
          offers: {
            '@type': 'Offer',
            price: '249',
            priceCurrency: 'AUD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '249',
              priceCurrency: 'AUD',
              unitCode: 'MON',
              billingIncrement: 1,
            },
          },
        },
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#receptionist-follow-up`,
          name: 'Receptionist + Follow-Up',
          description: 'Combined inbound AI receptionist and outbound follow-up service.',
          areaServed: 'Australia',
          offers: {
            '@type': 'Offer',
            price: '399',
            priceCurrency: 'AUD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '399',
              priceCurrency: 'AUD',
              unitCode: 'MON',
              billingIncrement: 1,
            },
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: AI_FAQS.map((faq) => ({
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

    const existingScript = document.getElementById('ai-jsonld');
    if (existingScript) existingScript.remove();

    const script = document.createElement('script');
    script.id = 'ai-jsonld';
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
    <div className="bg-bg text-text [--text-muted:#54504A]">
      {/* 1. HERO */}
      <section
        id="hero"
        className="section-shell w-full bg-bg px-5 sm:px-8 lg:px-12"
      >
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">AI AUTOMATION</p>
            <h1
              className="mt-4 font-display text-4xl font-bold tracking-[-0.02em] leading-[1.08] text-text sm:text-5xl lg:text-[3.25rem]"
              style={{ textWrap: 'balance' }}
            >
              Answer every call. Cut the admin.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              We set up AI that picks up your phone, follows up with customers and handles the
              paperwork you hate.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/start#call"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-button bg-btn-primary-bg px-6 py-3.5 text-sm font-medium text-btn-primary-text whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              >
                <span>Book a free call</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href="tel:+61435758455"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-button border border-border bg-surface px-6 py-3.5 text-sm font-medium text-text tabular-nums whitespace-nowrap shrink-0 transition-colors hover:border-text hover:bg-surface-alt"
              >
                <Phone aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                <span>Call 0435 758 455</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE SHORT ANSWER */}
      <section
        id="short-answer"
        aria-labelledby="ai-short-answer-heading"
        className="w-full bg-bg pb-16 sm:pb-24 px-5 sm:px-8 lg:px-12"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="mx-auto max-w-3xl rounded-card border border-border bg-surface p-7 sm:p-9 shadow-card">
              <h2
                id="ai-short-answer-heading"
                className="font-display text-xl font-bold tracking-[-0.02em] text-text sm:text-2xl"
              >
                The short answer
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Nexamor builds AI systems for Australian small businesses: AI that answers inbound
                calls, makes follow-up calls, books jobs into your calendar and automates admin
                like quotes, invoices and reminders. We set it up and look after it.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 3. THREE FEATURE BLOCKS */}
      <section
        id="what-it-handles"
        aria-labelledby="ai-features-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="max-w-2xl">
              <p className="eyebrow">WHAT IT HANDLES</p>
              <h2
                id="ai-features-heading"
                className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Calls answered, leads followed up, admin cleared.
              </h2>
            </div>

            <div className="mt-16 sm:mt-20 space-y-20 sm:space-y-24 lg:space-y-28">
              {FEATURE_BLOCKS.map((block, index) => {
                const textOnLeftDesktop = index % 2 === 0;
                return (
                  <div
                    key={block.title}
                    className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16"
                  >
                    {/* Text: always first on mobile; alternates left/right on desktop */}
                    <div
                      className={`order-1 ${textOnLeftDesktop ? 'lg:order-1' : 'lg:order-2'}`}
                    >
                      <p className="eyebrow">
                        {block.number} · {block.title}
                      </p>
                      <h3
                        className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-text sm:text-4xl lg:text-[2.5rem]"
                        style={{ textWrap: 'balance' }}
                      >
                        {block.title}
                      </h3>
                      <p className="mt-5 text-base leading-relaxed text-muted">
                        {block.description}
                      </p>

                      <ul className="mt-7 space-y-3.5 text-sm leading-relaxed sm:text-base">
                        {block.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <Check
                              aria-hidden="true"
                              className="mt-1 h-4 w-4 shrink-0 text-accent"
                            />
                            <span className="text-text">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Illustration: always below text on mobile; alternates right/left on desktop */}
                    <div
                      className={`order-2 flex justify-center ${
                        textOnLeftDesktop ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex aspect-[4/3] w-full max-w-[460px] items-center justify-center">
                        <img
                          src={block.imageSrc}
                          alt={block.imageAlt}
                          width={block.imageWidth}
                          height={block.imageHeight}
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

      {/* 4. HOW IT WORKS */}
      <section
        id="how-it-works"
        aria-labelledby="ai-how-it-works-heading"
        className="section-shell w-full bg-bg px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="max-w-2xl">
              <p className="eyebrow">HOW IT WORKS</p>
              <h2
                id="ai-how-it-works-heading"
                className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Three simple steps from call to live.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex flex-col rounded-card border border-border bg-surface p-7 sm:p-8 shadow-card"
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

      {/* 5. PRICING */}
      <section
        id="ai-pricing"
        aria-labelledby="ai-pricing-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">PRICING</p>
              <h2
                id="ai-pricing-heading"
                className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Clear pricing, month to month.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                First month free on monthly plans. Cancel any month with 14 days&apos; notice.
              </p>
            </div>

            {/* Core 3 monthly voice plans */}
            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
              {CORE_PLANS.map((plan) => {
                const isHighlighted = Boolean(plan.highlighted);

                return (
                  <div
                    key={plan.name}
                    className={`relative flex flex-col rounded-card bg-surface p-7 sm:p-8 ${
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

                      <div className="mt-4 flex flex-wrap items-baseline gap-x-1 gap-y-1">
                        <span className="font-display text-4xl font-extrabold tracking-[-0.04em] leading-none tabular-nums text-text sm:text-[3rem]">
                          {plan.priceMain}
                        </span>
                        {plan.priceSuffix && (
                          <span className="text-sm font-medium text-muted">
                            {plan.priceSuffix}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-xs font-medium text-muted tabular-nums">
                        {plan.setupLine}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-text">
                        {plan.description}
                      </p>
                    </div>

                    <div aria-hidden="true" className="my-6 h-px w-full bg-border" />

                    <ul className="space-y-3 text-sm leading-relaxed text-text">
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
                        Book a free call
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Extra 2 plans: AI Admin & Full AI System */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch lg:mx-auto lg:w-[calc((100%-3rem)*2/3+1.5rem)]">
              {EXTRA_PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className="plan-card flex h-full flex-col rounded-card border border-border bg-surface p-7 sm:p-8 shadow-card"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-text">
                      {plan.name}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="font-display text-3xl font-extrabold tracking-[-0.03em] leading-none tabular-nums text-text sm:text-4xl">
                        {plan.priceMain}
                      </span>
                      {plan.priceSuffix && (
                        <span className="text-sm font-medium text-muted">
                          {plan.priceSuffix}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-xs font-medium text-muted tabular-nums">
                      {plan.setupLine}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {plan.description}
                    </p>
                  </div>

                  <div aria-hidden="true" className="my-6 h-px w-full bg-border" />

                  <ul className="space-y-3 text-sm leading-relaxed text-text">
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
                      className="inline-flex w-full items-center justify-center rounded-button border border-border bg-transparent px-5 py-3 text-sm font-medium text-text whitespace-nowrap transition-colors hover:border-text hover:bg-surface-alt"
                    >
                      Book a free call
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-muted sm:text-sm">
              Prices include GST. First month free on monthly plans. Cancel any month with 14
              days&apos; notice. Extra call minutes are listed on your quote. Outbound calls only
              go to people who&apos;ve enquired or agreed to hear from you.
            </p>
          </div>
        </RevealOnScroll>
      </section>

      {/* 6. HOW WE HANDLE CALLS AND DATA */}
      <section
        id="calls-and-data"
        aria-labelledby="calls-and-data-heading"
        className="section-shell w-full bg-bg px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="mx-auto max-w-3xl rounded-card border border-border bg-surface p-7 sm:p-9 shadow-card">
              <div className="flex items-center gap-3">
                <ShieldCheck
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-5 w-5 shrink-0 text-accent"
                />
                <h2
                  id="calls-and-data-heading"
                  className="font-display text-2xl font-bold tracking-[-0.02em] leading-[1.15] text-text sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  How we handle calls and data
                </h2>
              </div>

              <ul className="mt-6 space-y-4 text-sm leading-relaxed sm:text-base">
                {COMPLIANCE_POINTS.map((point) => (
                  <li key={point.lead} className="flex items-start gap-3">
                    <Check
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="mt-1 h-4 w-4 shrink-0 text-accent"
                    />
                    <span>
                      <strong className="font-semibold text-text">{point.lead}</strong>{' '}
                      <span className="text-muted">{point.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section
        id="faq"
        aria-labelledby="ai-faq-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="mx-auto max-w-[760px]">
            <h2
              id="ai-faq-heading"
              className="font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
            >
              AI automation questions, answered
            </h2>
            <p className="mt-3 text-[13.5px] text-muted">
              Can&apos;t find your question? Just call or email.
            </p>

            <div className="mt-10 divide-y divide-border border-y border-border">
              {AI_FAQS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                const buttonId = `ai-faq-button-${index}`;
                const panelId = `ai-faq-panel-${index}`;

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
        crossLinks={[
          { prefix: 'Looking for websites + marketing tools?', label: 'Growth', to: '/growth' },
          { prefix: 'Need a flat-price website?', label: 'Pricing', to: '/pricing' },
        ]}
      />
    </div>
  );
}
