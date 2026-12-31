import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const OFFERINGS = [
  {
    eyebrow: 'AI AUTOMATION',
    heading: 'AI that answers your calls and clears your admin.',
    bullets: [
      'AI receptionist for inbound calls',
      'Outbound follow-ups and reminders',
      'Less admin, more jobs',
    ],
    priceMain: 'From $199/mo',
    priceDetail: 'first month free',
    cta: 'See AI Automation',
    to: '/ai',
  },
  {
    eyebrow: 'APPS',
    heading: 'One app for iPhone, Android and web.',
    bullets: [
      'Booking, ordering and client portals',
      'Team and field apps',
      'Clickable prototype in 5 days',
    ],
    priceMain: 'From $3,500',
    priceDetail: 'prototype $490',
    cta: 'See Apps',
    to: '/apps',
  },
];

export default function BeyondWebsiteSection() {
  return (
    <section
      id="beyond-website"
      aria-labelledby="beyond-website-heading"
      className="section-shell w-full bg-surface-alt px-5 sm:px-8 lg:px-12 border-t border-border"
    >
      <RevealOnScroll>
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">BEYOND THE WEBSITE</p>
            <h2
              id="beyond-website-heading"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] leading-[1.12] text-text sm:text-4xl lg:text-[2.5rem]"
              style={{ textWrap: 'balance' }}
            >
              Ready to grow past a website?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Same flat prices, same written agreement, and you own everything.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:items-stretch">
            {OFFERINGS.map((item) => (
              <div
                key={item.to}
                className="plan-card flex h-full flex-col rounded-card border border-border bg-surface p-7 sm:p-9 shadow-card"
              >
                <div>
                  <p className="eyebrow">{item.eyebrow}</p>
                  <h3
                    className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] leading-[1.18] text-text"
                    style={{ textWrap: 'balance' }}
                  >
                    {item.heading}
                  </h3>

                  <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-[-0.03em] tabular-nums text-text">
                      {item.priceMain}
                    </span>
                    <span className="text-sm font-medium text-muted">
                      <span aria-hidden="true">· </span>
                      {item.priceDetail}
                    </span>
                  </p>
                </div>

                <div aria-hidden="true" className="my-6 h-px w-full bg-border" />

                <ul className="space-y-3 text-sm leading-relaxed text-text sm:text-base">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="mt-1 h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    to={item.to}
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-button bg-btn-primary-bg px-6 py-3 text-sm font-medium text-btn-primary-text whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
