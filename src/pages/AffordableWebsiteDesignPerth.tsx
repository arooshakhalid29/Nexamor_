import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Coffee,
  Globe,
  KeyRound,
  Lock,
  Scissors,
  SearchX,
  ShoppingBag,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

interface SituationCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

const SITUATION_CARDS: SituationCard[] = [
  {
    icon: SearchX,
    title: "Customers can't find you online",
    description:
      "When someone in Australia searches for what you offer, your business doesn't show up clearly with the details they need to get in touch.",
  },
  {
    icon: Globe,
    title: 'You only have social media',
    description:
      'Relying on social pages alone means visitors have to scroll through posts just to find your services, location or contact details.',
  },
  {
    icon: Lock,
    title: "Your current website is hard to use or you don't control it",
    description:
      'Maybe it is awkward on phones, tricky to edit yourself, or someone else holds the logins and passwords.',
  },
];

const STARTER_CHECKLIST = [
  '5 pages of your choice (for example Home, About, Services, Contact)',
  'Professional design made for your business',
  'Live in 48 hours',
  'Works perfectly on phones',
  'Easy to edit yourself, like a Word document',
  'Set up to be found on Google',
  'Contact form that goes straight to your email',
  'Simple visitor stats',
  'Secure from day one',
  'Unlimited changes until you’re happy',
  'You own everything',
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Tell us about your business',
    description:
      'A short form and a quick call. You tell us what you do and who you want to reach, and send your photos and text.',
    day: 'Hour 0',
  },
  {
    number: '02',
    title: 'We design and build',
    description:
      'We turn your brief into a real website. By the end of the first day, you can see it working on a private link.',
    day: 'Hours 1 to 24',
  },
  {
    number: '03',
    title: 'You review, we refine',
    description:
      'Send us all your changes in one go. We update them within hours, as many times as you like.',
    day: 'Hours 24 to 40',
  },
  {
    number: '04',
    title: 'Launch and handover',
    description:
      'Your website goes live and you get every login and file, plus a short video showing you how to edit it.',
    day: 'Hours 40 to 48',
  },
];

const OWNERSHIP_POINTS = [
  {
    lead: 'Every login handed over.',
    detail:
      'Your design, content, project files, domain settings and logins are registered in your name and handed over at launch, explained in plain English.',
  },
  {
    lead: 'Plain-English agreements.',
    detail:
      'Every project starts with a written summary covering the exact price (GST included), page count and launch timeline. No surprise hourly bills.',
  },
  {
    lead: 'No lock-in or exit fees.',
    detail:
      'Nothing is held back. If you ever want to work with someone else, you can take your entire website with you.',
  },
  {
    lead: 'Easy to update yourself.',
    detail:
      'Edit text and photos like a Word document, with a short handover video showing you how.',
  },
];

interface BusinessCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

const BUSINESS_TYPES: BusinessCard[] = [
  {
    icon: Coffee,
    title: 'Cafés',
    description:
      'Let customers check your menu, opening hours and location on their phone, see what you serve and get in touch with enquiries.',
  },
  {
    icon: Wrench,
    title: 'Tradies',
    description:
      'Let customers see the work you do and where you operate, tap to call from their phone or send a contact form enquiry straight to your email.',
  },
  {
    icon: Scissors,
    title: 'Salons',
    description:
      'Let customers browse your services, check your opening hours, view your photos and reach you by phone or contact form.',
  },
  {
    icon: ShoppingBag,
    title: 'Local shops',
    description:
      "Let customers see what you offer, find out when you're open, check how to visit and send a message straight to your inbox.",
  },
];

const PERTH_FAQS = [
  {
    question: 'How much does it cost?',
    answer:
      'A 5-page Starter website is A$500 flat, one-off, including GST. You receive the scope, price and timeline in writing before work starts, with no hidden extras or surprise hourly bills. Optional extras are listed plainly on our pricing page: Showcase websites start from A$700, Industry Specialist websites from A$1,500, online stores from A$700 and a logo and brand pack is A$199.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Starter websites go live in 48 hours once we receive your completed form, photos and text. Showcase and Industry Specialist websites take 7 business days from your kickoff call. Larger sites are timed on the call and put in writing.',
  },
  {
    question: 'Who owns the website?',
    answer:
      'You do. On one-off website builds, the design, content, project files, domain settings and every login are registered in your name and handed over to you at launch, explained in plain English. Nothing is held back and you can take it anywhere.',
  },
  {
    question: 'Are there ongoing costs?',
    answer:
      "No required ongoing costs. Hosting is included at no extra cost. Care plans are optional (Basic A$49 a month, Plus A$99 a month, Specialist from A$129 a month), your first month is free with every new website, and you can cancel any month with 14 days' notice and no exit fees. Your website keeps working either way.",
  },
  {
    question: 'What do you need from me?',
    answer:
      "A short brief, your logo if you have one, and any photos or text you want to use. If you don't have text, we can help write it. The 48-hour clock starts once we have your form, photos and text.",
  },
];

const PAGE_TITLE = 'Affordable Website Design Australia | Nexamor';
const PAGE_DESCRIPTION =
  'Australian owned. A$500 websites for businesses across Australia, live in 48 hours, with every login handed to you at launch.';
const CANONICAL_URL = 'https://nexamor.com/affordable-website-design-perth';

export default function AffordableWebsiteDesignPerth() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    const prevTitle = document.title;
    const ogImageUrl =
      'https://nexamor.com/assets/aistudio/Screenshot_2026-11-15_at_9.25.41_PM_ce07e15e.png';

    document.title = PAGE_TITLE;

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
      PAGE_DESCRIPTION
    );
    setMeta(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement('link');
        l.setAttribute('rel', 'canonical');
        return l;
      },
      'href',
      CANONICAL_URL
    );
    setMeta(
      'meta[property="og:type"]',
      () => createMeta('property', 'og:type'),
      'content',
      'website'
    );
    setMeta(
      'meta[property="og:site_name"]',
      () => createMeta('property', 'og:site_name'),
      'content',
      'Nexamor'
    );
    setMeta(
      'meta[property="og:title"]',
      () => createMeta('property', 'og:title'),
      'content',
      PAGE_TITLE
    );
    setMeta(
      'meta[property="og:description"]',
      () => createMeta('property', 'og:description'),
      'content',
      PAGE_DESCRIPTION
    );
    setMeta(
      'meta[property="og:url"]',
      () => createMeta('property', 'og:url'),
      'content',
      CANONICAL_URL
    );
    setMeta(
      'meta[property="og:image"]',
      () => createMeta('property', 'og:image'),
      'content',
      ogImageUrl
    );
    setMeta(
      'meta[name="twitter:card"]',
      () => createMeta('name', 'twitter:card'),
      'content',
      'summary_large_image'
    );
    setMeta(
      'meta[name="twitter:title"]',
      () => createMeta('name', 'twitter:title'),
      'content',
      PAGE_TITLE
    );
    setMeta(
      'meta[name="twitter:description"]',
      () => createMeta('name', 'twitter:description'),
      'content',
      PAGE_DESCRIPTION
    );

    const jsonLdData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${CANONICAL_URL}#webpage`,
          url: CANONICAL_URL,
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          breadcrumb: { '@id': `${CANONICAL_URL}#breadcrumb` },
          mainEntity: { '@id': `${CANONICAL_URL}#faq` },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${CANONICAL_URL}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://nexamor.com/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Affordable website design for Australian businesses',
              item: CANONICAL_URL,
            },
          ],
        },
        {
          '@type': 'Service',
          '@id': `${CANONICAL_URL}#starter-website`,
          name: 'Starter Website for Businesses Across Australia',
          description:
            'Australian owned. A professional 5-page website for businesses across Australia, A$500 flat including GST, live in 48 hours with every login handed over at launch.',
          areaServed: 'Australia',
          provider: {
            '@type': 'Organization',
            name: 'Nexamor',
            url: 'https://nexamor.com',
            telephone: '+61435758455',
            email: 'nexamorau@gmail.com',
          },
          offers: {
            '@type': 'Offer',
            price: '500',
            priceCurrency: 'AUD',
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${CANONICAL_URL}#faq`,
          mainEntity: PERTH_FAQS.map((faq) => ({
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

    const existingScript = document.getElementById('perth-jsonld');
    if (existingScript) existingScript.remove();

    const script = document.createElement('script');
    script.id = 'perth-jsonld';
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
      <section id="hero" className="section-shell w-full bg-bg px-5 sm:px-8 lg:px-12">
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">AUSTRALIA</p>
            <h1
              className="mt-4 font-display text-4xl font-bold tracking-[-0.025em] leading-[1.08] text-text sm:text-5xl lg:text-[3.5rem]"
              style={{ textWrap: 'balance' }}
            >
              Affordable website design for Australian businesses
            </h1>
            <p className="mt-4 text-sm font-semibold text-text sm:text-base">
              Australian born and Australian owned
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              Help customers find you, see what you do and get in touch. A$500, live in 48 hours.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
              <Link
                to="/start"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-button bg-btn-primary-bg px-6 py-3.5 text-sm font-medium text-btn-primary-text whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              >
                <span>Get started</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/pricing"
                className="link-underline inline-flex items-center justify-center py-2 text-sm font-semibold text-text whitespace-nowrap shrink-0 hover:text-accent"
              >
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IS THIS YOU? */}
      <section
        id="is-this-you"
        aria-labelledby="is-this-you-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="order-1 lg:order-1 lg:col-span-7">
                <h2
                  id="is-this-you-heading"
                  className="font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Is this you?
                </h2>

                <div className="mt-8 space-y-4">
                  {SITUATION_CARDS.map((card) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={card.title}
                        className="plan-card flex items-start gap-4 rounded-card border border-border bg-surface p-6 shadow-card"
                      >
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                        />
                        <div>
                          <h3 className="font-display text-lg font-bold tracking-[-0.015em] leading-snug text-text">
                            {card.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="order-2 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
                <div className="flex aspect-[4/3] w-full max-w-[460px] items-center justify-center">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image__22__dfae9234.jpeg"
                    alt="Illustration of a customer searching on a phone with a magnifying glass and unable to find a business online"
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 3. WHAT YOU GET FOR A$500 */}
      <section
        id="what-you-get"
        aria-labelledby="what-you-get-heading"
        className="section-shell w-full bg-bg px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
                <div className="flex aspect-[4/3] w-full max-w-[460px] items-center justify-center">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image__23__5b3465b9.jpeg"
                    alt="Illustration of a website separating into blocks including a photo gallery, contact form, map pin, email, phone and search bar"
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <h2
                  id="what-you-get-heading"
                  className="font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  What you get for A$500
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  Every Starter website is one-off, GST included, with everything listed below
                  included from day one.
                </p>

                <div className="mt-8 rounded-card border border-border bg-surface p-7 sm:p-8 shadow-card">
                  <ul className="grid grid-cols-1 gap-x-7 gap-y-3.5 text-sm leading-relaxed text-text sm:grid-cols-2">
                    {STARTER_CHECKLIST.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className="mt-1 h-4 w-4 shrink-0 text-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-muted">
                  Need more than 5 pages, animation and 3D, industry-specific features, an online
                  store, a logo or optional care?{' '}
                  <Link
                    to="/pricing"
                    className="link-underline font-medium text-text hover:text-accent"
                  >
                    See all prices on our pricing page
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 4. HOW IT WORKS */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="order-1 lg:order-1 lg:col-span-7 text-left">
                <p className="eyebrow">HOW IT WORKS</p>
                <h2
                  id="how-it-works-heading"
                  className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl lg:text-[2.75rem]"
                >
                  How it works
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Four steps from your first message to launch. Starter websites go live within 48
                  hours once we receive your completed brief, photos and text.
                </p>
              </div>

              <div className="order-2 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
                <div className="flex aspect-[4/3] w-full max-w-[460px] items-center justify-center">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image__24__010619af.jpeg"
                    alt="Illustration of two people seated at a table sketching a website layout next to a laptop"
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </div>

            <div className="relative mt-14 sm:mt-16">
              <div
                aria-hidden="true"
                className="hidden md:block lg:hidden mb-8 h-[1.5px] w-full bg-border"
              />
              <div
                aria-hidden="true"
                className="md:hidden absolute left-[19.25px] top-[20px] bottom-[44px] w-[1.5px] bg-border"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-[20px] left-[20px] right-[calc((100%-60px)/4-20px)] h-[1.5px] bg-border"
              />

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-10 lg:grid-cols-4 lg:gap-5">
                {HOW_IT_WORKS_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="relative flex flex-row items-start gap-4 md:flex-col md:gap-0"
                  >
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-button border border-btn-primary-bg bg-btn-primary-bg font-mono text-xs font-semibold text-btn-primary-text tabular-nums">
                      {step.number}
                    </div>

                    <div className="pt-1 md:pt-5 flex flex-col">
                      <h3 className="font-display text-[15px] font-bold tracking-[-0.02em] leading-snug text-text">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                        {step.description}
                      </p>
                      <p className="mt-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-accent tabular-nums">
                        {step.day}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-10 text-sm leading-relaxed text-muted">
              The 48 hours start once we have your form, photos, and text. Showcase and Industry
              Specialist websites take 7 business days.
            </p>
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. YOUR WEBSITE STAYS YOURS */}
      <section
        id="ownership"
        aria-labelledby="ownership-heading"
        className="section-shell w-full bg-bg px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
                <div className="flex aspect-[4/3] w-full max-w-[460px] items-center justify-center">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image__25__bb488576.jpeg"
                    alt="Illustration of hands handing over a key and folder to a business owner in front of a laptop"
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <div className="rounded-card border border-border bg-surface p-7 sm:p-9 shadow-card">
                  <div className="flex items-center gap-3">
                    <KeyRound
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-5 w-5 shrink-0 text-accent"
                    />
                    <h2
                      id="ownership-heading"
                      className="font-display text-2xl font-bold tracking-[-0.02em] leading-[1.15] text-text sm:text-3xl"
                      style={{ textWrap: 'balance' }}
                    >
                      Your website stays yours
                    </h2>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-muted">
                    When your website launches, every login is handed over to you. Everything is
                    backed by plain-English agreements so you always know what you are paying for
                    and what you own.
                  </p>

                  <ul className="mt-6 space-y-4 text-sm leading-relaxed sm:text-base">
                    {OWNERSHIP_POINTS.map((point) => (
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
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 6. BUILT FOR BUSINESSES LIKE YOURS */}
      <section
        id="businesses"
        aria-labelledby="businesses-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="order-1 lg:order-1 lg:col-span-7">
                <h2
                  id="businesses-heading"
                  className="font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Built for businesses like yours
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  Clear, mobile-friendly websites designed to help customers across Australia take
                  the next step.
                </p>
              </div>

              <div className="order-2 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
                <div className="flex aspect-[4/3] w-full max-w-[460px] items-center justify-center">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image__26__90b2115f.jpeg"
                    alt="Illustration of a row of Australian shopfronts including a café, salon, tradie van and local shop, each with a mobile website"
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
              {BUSINESS_TYPES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="plan-card flex h-full flex-col rounded-card border border-border bg-surface p-7 shadow-card"
                  >
                    <Icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 text-accent" />
                    <h3 className="mt-5 font-display text-lg font-bold tracking-[-0.015em] text-text">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 7. FAQ */}
      <section
        id="faq"
        aria-labelledby="perth-faq-heading"
        className="section-shell w-full bg-bg px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="mx-auto max-w-[760px]">
            <h2
              id="perth-faq-heading"
              className="font-display text-3xl font-bold tracking-[-0.02em] leading-[1.12] text-text sm:text-4xl"
            >
              Frequently asked questions
            </h2>
            <p className="mt-3 text-[13.5px] text-muted">
              Can&apos;t find your question? Call 0435 758 455 or email nexamorau@gmail.com.
            </p>

            <div className="mt-10 divide-y divide-border border-y border-border">
              {PERTH_FAQS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                const buttonId = `perth-faq-button-${index}`;
                const panelId = `perth-faq-panel-${index}`;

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

      {/* 8. CLOSING */}
      <section
        id="ready"
        aria-labelledby="ready-heading"
        className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
      >
        <RevealOnScroll>
          <div className="section-container">
            <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="order-2 flex justify-center lg:order-1 lg:col-span-5 lg:justify-start">
                <div className="flex aspect-[4/3] w-full max-w-[460px] items-center justify-center">
                  <img
                    src="/assets/aistudio/Gemini_Generated_Image__21__8186bc86.jpeg"
                    alt="Illustration of a café owner holding a takeaway coffee beside a laptop and phone displaying her new website"
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <div className="rounded-card border border-border bg-surface p-8 sm:p-11 shadow-card">
                  <h2
                    id="ready-heading"
                    className="font-display text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-text sm:text-4xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Ready to get your business online?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    Send a short brief and get a flat price in writing, or book a free 30-minute
                    call to talk through your website.
                  </p>
                  <div className="mt-8">
                    <Link
                      to="/start"
                      className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-button bg-btn-primary-bg px-6 py-3.5 text-sm font-medium text-btn-primary-text whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                    >
                      <span>Get started</span>
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
