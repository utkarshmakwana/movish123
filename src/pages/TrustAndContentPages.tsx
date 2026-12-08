import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, Phone, MessageCircle, MapPin, CheckCircle2, ArrowRight, Search } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SampleCoDDocument, RvsfFacilitySchematic } from '../components/ProofVisuals';
import { ALL_FAQS } from '../data/faqs';
import { BLOG_POSTS, getBlogBySlug } from '../data/blogPosts';
import { SITE_CONFIG } from '../data/siteConfig';
import { FACILITY_MEDIA } from '../data/media';
import { Lang } from '../data/i18n';
import { trackEvent, buildGeneralWhatsAppUrl, submitLeadToCRM } from '../utils/analytics';

export function AboutAndAuthorisationPage({ lang = 'en', mode = 'authorisation' }: { lang?: Lang; mode?: 'about' | 'authorisation' }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const path = mode === 'about' ? `${prefix}/about/` : `${prefix}/authorisation/`;
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: mode === 'about' ? 'About Us' : 'RVSF Authorisation', path },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title={
          mode === 'about'
            ? 'About Us – Movish Recycling LLP | Ahmedabad Gujarat RVSF'
            : 'RVSF Authorisation, GPCB Consent & CoD Proof | Movish'
        }
        description="Learn about Movish Recycling LLP, our mission, vision, leadership, environmental impact, Ashok Leyland & Harit initiatives, and government-approved RVSF plant in Ahmedabad."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-sm font-bold uppercase tracking-wider text-[#1B3B73]">
            Government-Approved RVSF · Ahmedabad & Gujarat
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            {mode === 'about'
              ? 'About Movish Recycling LLP'
              : 'RVSF Authorisation & Facility Credentials'}
          </h1>
          <p className="text-lg text-[#475569] leading-relaxed">
            Movish Recycling LLP is a government-approved Registered Vehicle Scrapping Facility (RVSF) in Ahmedabad. We help car, bike, auto, truck, and fleet owners across Gujarat scrap old vehicles safely, get instant bank payments, and receive legal RTO RC cancellation without any hassle.
          </p>
        </div>

        {/* Impact & Contribution Numbers */}
        <div className="bg-[#0F172A] text-white rounded-2xl p-8 sm:p-10 space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              Our Contribution to a Cleaner Gujarat
            </h2>
            <p className="text-base text-[#CBD5E1] mt-1.5">
              Every vehicle scrapped at our plant helps reduce pollution and recover reusable steel cleanly.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-2">
            {SITE_CONFIG.impactStats.map((stat) => (
              <div key={stat.label} className="bg-[#1E293B] border border-[#334155] rounded-xl p-5">
                <p className="text-3xl sm:text-4xl font-extrabold text-[#93C5FD] font-display">
                  {stat.value}
                </p>
                <p className="text-sm sm:text-base text-[#E2E8F0] font-medium mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 space-y-3">
            <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1B3B73] bg-[#EFF4FA] rounded-full">
              Our Mission
            </span>
            <h2 className="text-2xl font-extrabold text-[#0F172A] font-display">
              Simple, Honest & Legal Vehicle Scrapping
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              To make vehicle scrapping effortless for every owner in Gujarat by offering transparent pricing, free doorstep pickup, instant bank transfer, and guaranteed RTO RC cancellation.
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 space-y-3">
            <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1B3B73] bg-[#EFF4FA] rounded-full">
              Our Vision
            </span>
            <h2 className="text-2xl font-extrabold text-[#0F172A] font-display">
              Leading Eco-Friendly Auto Recycling in India
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              To replace polluting informal scrap yards with modern, zero-spill recycling plants that protect our environment and support India’s circular steel economy.
            </p>
          </div>
        </div>

        {/* Owner Bio & Company Team Image */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <figure className="lg:col-span-6 bg-[#F1F5F9]">
            <img
              src={FACILITY_MEDIA.depollutionBay.src}
              alt="Movish Recycling LLP operations team at the Ahmedabad RVSF plant"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[300px] object-cover"
            />
          </figure>
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-4">
            <span className="text-sm font-bold uppercase tracking-wider text-[#1B3B73]">
              Leadership & Team
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display">
              {SITE_CONFIG.leadership.ownerName}
            </h2>
            <p className="text-base font-semibold text-[#334155]">{SITE_CONFIG.leadership.ownerRole}</p>
            <p className="text-base text-[#475569] leading-relaxed">
              {SITE_CONFIG.leadership.ownerBio}
            </p>
            <p className="text-sm text-[#64748B] pt-2 border-t border-[#E2E8F0]">
              Our trained plant technicians, flatbed drivers, and RTO documentation specialists operate from our Bakrol Circle, SP Ring Road facility in Ahmedabad.
            </p>
          </div>
        </div>

        {/* Ashok Leyland & Harit Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-8 space-y-3">
            <h2 className="text-xl font-extrabold text-[#0F172A] font-display">
              {SITE_CONFIG.partnersAndInitiatives.ashokLeyland.title}
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              {SITE_CONFIG.partnersAndInitiatives.ashokLeyland.summary}
            </p>
          </div>
          <div className="bg-[#EFF4FA]/60 border border-[#1B3B73]/20 rounded-2xl p-8 space-y-3">
            <h2 className="text-xl font-extrabold text-[#0F172A] font-display">
              {SITE_CONFIG.partnersAndInitiatives.harit.title}
            </h2>
            <p className="text-base text-[#334155] leading-relaxed">
              {SITE_CONFIG.partnersAndInitiatives.harit.summary}
            </p>
          </div>
        </div>

        {/* Authorisation & Certificates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-extrabold text-[#0F172A] font-display">
              Authorisation & Statutory Record
            </h2>
            <dl className="divide-y divide-[#E2E8F0] text-base">
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[#475569]">Legal Entity</dt>
                <dd className="font-semibold text-[#0F172A] sm:text-right">{SITE_CONFIG.brandName}</dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[#475569]">RVSF Registration No.</dt>
                <dd className="font-mono font-semibold text-[#1B3B73] sm:text-right">
                  {SITE_CONFIG.authorisation.rvsfRegNo}
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[#475569]">GPCB Consent (CCA)</dt>
                <dd className="font-mono font-semibold text-[#0F172A] sm:text-right">
                  {SITE_CONFIG.authorisation.gpcbConsentNo}
                </dd>
              </div>
              <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <dt className="text-[#475569]">Facility Address</dt>
                <dd className="text-[#0F172A] sm:text-right sm:max-w-xs">{SITE_CONFIG.address.full}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <SampleCoDDocument />
          </div>
        </div>

        {/* Estimated CTA */}
        <div className="bg-[#1B3B73] text-white rounded-2xl p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              Ready to Check Your Vehicle’s Scrap Value?
            </h2>
            <p className="text-base text-[#DBEAFE]">
              Get an instant quote on WhatsApp with free doorstep pickup and legal RC cancellation.
            </p>
          </div>
          <Link
            to={`${prefix}/get-scrap-value/`}
            className="inline-flex items-center gap-2 px-6 py-4 text-base font-bold text-[#0F172A] bg-white rounded-xl hover:bg-[#F1F5F9] transition-colors whitespace-nowrap"
          >
            Get Instant Scrap Estimate <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}

export function ReviewsPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Reviews & Case Logs', path: `${prefix}/reviews/` },
  ];

  const caseLogs = [
    {
      city: 'Ahmedabad (Bopal · GJ-01)',
      vehicle: '2010 Maruti Swift VDi · Running',
      outcome: 'Same-day flatbed pickup, ₹31,200 IMPS settled in 24 mins, CoD issued in 30 hrs, GJ-01 RC deregistered.',
    },
    {
      city: 'Gandhinagar (Sector 21 · GJ-18)',
      vehicle: '2009 Honda City Petrol · Parked 2 Years',
      outcome: 'Winch extraction from bungalow driveway, 3-line quote matched physical check, CoD redeemed for 25% Gujarat road-tax rebate.',
    },
    {
      city: 'Changodar GIDC (Ahmedabad · GJ-38)',
      vehicle: '4 × Retired Staff & Delivery LCVs',
      outcome: 'Single-day weighbridge lot clearance with corporate GST records and 4 Vahan CVS certificates for asset write-off.',
    },
    {
      city: 'Surat (Adajan · GJ-05)',
      vehicle: '2011 Hyundai i20 · Flood Damaged',
      outcome: '48-hr carrier pickup, transparent accident deduction shown upfront, bank payout cleared before vehicle left Surat.',
    },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Customer Case Logs & Verified Reviews | Movish RVSF Gujarat"
        description="See real Gujarat vehicle scrapping turnaround logs across Ahmedabad, Gandhinagar, Surat & GIDC hubs from Movish Recycling LLP."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Gujarat vehicle scrapping case logs & customer feedback
          </h1>
          <p className="text-base text-[#475569] mt-2 max-w-3xl">
            In line with our strict compliance policy, we publish verifiable service turnaround logs and verified customer reviews with permission — never fabricated stock testimonials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {caseLogs.map((c) => (
            <div key={c.vehicle} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2">
              <p className="text-xs font-mono text-[#1B3B73] font-semibold">{c.city}</p>
              <h2 className="text-base font-bold text-[#0F172A]">{c.vehicle}</h2>
              <p className="text-sm text-[#475569] leading-relaxed">{c.outcome}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#0F172A] text-white rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Scrapped a vehicle with Movish Recycling LLP?</h2>
            <p className="text-xs text-slate-300 mt-1">
              Share your experience on our verified Ahmedabad Google Business Profile to help other Gujarat owners.
            </p>
          </div>
          <Link
            to={`${prefix}/get-scrap-value/`}
            className="px-5 py-2.5 text-sm font-semibold bg-[#1B3B73] rounded-full hover:bg-[#132B54]"
          >
            Get Your Own Estimate
          </Link>
        </div>
      </section>
    </Layout>
  );
}

export function FaqPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const topics = ['All', 'Pricing & Payment', 'Documents & RC', 'CoD & Gujarat Benefits', 'Pickup & Towing', 'Fleet & Commercial'] as const;
  const [selectedTopic, setSelectedTopic] = useState<(typeof topics)[number]>('All');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string | null>(ALL_FAQS[0].id);

  const filtered = ALL_FAQS.filter((f) => {
    const matchTopic = selectedTopic === 'All' || f.topic === selectedTopic;
    const matchSearch =
      !search.trim() ||
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase());
    return matchTopic && matchSearch;
  });

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'FAQ', path: `${prefix}/faq/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Vehicle Scrapping FAQs for Gujarat & Ahmedabad | Movish"
        description="24 detailed answers on Gujarat vehicle scrap value, lost RC, bank hypothecation, Certificate of Deposit, road-tax rebate, towing, and fleet scrapping."
        breadcrumbs={breadcrumbs}
        faqs={ALL_FAQS.slice(0, 8)}
      />

      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Frequently asked questions — Gujarat vehicle scrapping
          </h1>
        </div>

        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions (e.g. lost RC, road tax, loan, Surat)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#1B3B73]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedTopic(t)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  selectedTopic === t ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-200 border-y border-[#E2E8F0] bg-white rounded-xl px-5">
          {filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full py-4 flex items-start justify-between gap-4 text-left"
                >
                  <div>
                    <span className="text-xs text-[#64748B] block">{faq.topic}</span>
                    <span className="text-sm sm:text-base font-semibold text-[#0F172A] mt-0.5 block">
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 mt-1 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && <p className="pb-4 text-sm text-[#475569] leading-relaxed">{faq.a}</p>}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-6 text-sm text-[#64748B]">No matching questions found. Call our desk for instant help.</p>
          )}
        </div>
      </section>
    </Layout>
  );
}

export function BlogIndexPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Guides & Blog', path: `${prefix}/blog/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Gujarat Vehicle Scrapping Guides & Blog | Movish RVSF"
        description="Gujarat-specific vehicle scrapping guides with worked local payout examples, RTO RC cancellation steps, road-tax rebate rules & fleet checklists."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Gujarat vehicle scrapping guides & worked examples
          </h1>
          <p className="text-base text-[#475569] mt-2 max-w-3xl">
            Up-to-date Gujarat RTO rules, real payout math, and decision guides written for vehicle owners in Ahmedabad, Surat, Vadodara, Rajkot, and across Gujarat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`${prefix}/blog/${post.slug}/`}
              className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:border-[#1B3B73] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-lg font-bold text-[#0F172A] group-hover:text-[#1B3B73] mt-2 leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">{post.excerpt}</p>
              </div>
              <span className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B73]">
                Read guide & worked example <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export function BlogPostPage({ lang = 'en' }: { lang?: Lang }) {
  const { slug } = useParams<{ slug: string }>();
  const prefix = lang === 'gu' ? '/gu' : '';
  const post = getBlogBySlug(slug ?? '') ?? BLOG_POSTS[0];

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Blog', path: `${prefix}/blog/` },
    { name: post.title, path: `${prefix}/blog/${post.slug}/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title={`${post.title.slice(0, 50)} | Movish`}
        description={post.excerpt}
        schemaType="article"
        articleMeta={{
          headline: post.title,
          datePublished: post.publishedDate,
          dateModified: post.lastVerified,
        }}
        breadcrumbs={breadcrumbs}
      />

      <article className="max-w-[820px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>Published {post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>Last verified {post.lastVerified}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-2 leading-tight">
            {post.title}
          </h1>
          <p className="text-base text-[#475569] mt-3 leading-relaxed">{post.excerpt}</p>
        </div>

        {/* Worked Local Example Table */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 bg-[#0F172A] text-white text-sm font-bold">
            {post.workedExample.title}
          </div>
          <dl className="divide-y divide-slate-100 text-sm">
            {post.workedExample.rows.map((r) => (
              <div key={r.label} className="px-5 py-3 flex justify-between gap-4">
                <dt className="text-[#334155]">{r.label}</dt>
                <dd className="font-mono font-semibold text-[#0F172A] tabular-nums text-right shrink-0">
                  {r.value}
                </dd>
              </div>
            ))}
            <div className="px-5 py-3.5 bg-[#EFF4FA] flex justify-between gap-4 font-bold text-[#1B3B73]">
              <dt>{post.workedExample.totalLabel}</dt>
              <dd className="font-mono tabular-nums text-right shrink-0">{post.workedExample.totalValue}</dd>
            </div>
          </dl>
        </div>

        {/* Article Body Sections */}
        <div className="space-y-6">
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-xl font-bold text-[#0F172A]">{sec.heading}</h2>
              {sec.body.map((p) => (
                <p key={p} className="text-base text-[#334155] leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#334155] leading-relaxed">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Action Box linking to Estimate Form + Related Money Page */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-[#0F172A]">Get the exact indicative figure for your vehicle</h3>
            <p className="text-xs text-[#475569] mt-1">
              Includes 3-line price breakdown + Gujarat road-tax rebate estimate in 60 seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to={`${prefix}/get-scrap-value/`}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54]"
            >
              Calculate Scrap Value
            </Link>
            <Link
              to={`${prefix}/${post.relatedVehicleSlug}/`}
              className="px-4 py-2 text-xs font-semibold text-[#1E293B] border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC]"
            >
              View Vehicle Page
            </Link>
          </div>
        </div>
      </article>
    </Layout>
  );
}

export function ContactPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Ahmedabad');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    await submitLeadToCRM({ type: 'contact', name, phone, city, message });
  };

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Contact', path: `${prefix}/contact/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Contact Movish Recycling LLP – Ahmedabad RVSF Facility"
        description="Contact Movish Recycling LLP’s Ahmedabad RVSF facility for doorstep vehicle scrapping across Gujarat. View address, map pin, phone, WhatsApp & working hours."
        schemaType="contact"
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        <div className="max-w-3xl space-y-3">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-sm font-bold uppercase tracking-wider text-[#1B3B73]">
            Ahmedabad RVSF Desk
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Contact Movish Recycling LLP
          </h1>
          <p className="text-lg text-[#475569] leading-relaxed">
            Speak directly with our Ahmedabad facility team for scrap quotes, doorstep pickup, or RC cancellation help.
          </p>
        </div>

        {/* 4 Quick Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2">
            <Phone className="w-6 h-6 text-[#1B3B73]" />
            <h2 className="text-base font-bold text-[#0F172A] font-display">Call Us Directly</h2>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'contact_page' })}
              className="block text-lg font-mono font-bold text-[#1B3B73] hover:underline"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2">
            <MessageCircle className="w-6 h-6 text-[#1B3B73]" />
            <h2 className="text-base font-bold text-[#0F172A] font-display">WhatsApp Desk</h2>
            <a
              href={buildGeneralWhatsAppUrl('Hello Movish Recycling LLP, I would like to visit or book a pickup.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent({ event: 'whatsapp_click', language: lang, label: 'contact_page' })}
              className="inline-block text-base font-bold text-[#1B3B73] hover:underline"
            >
              Chat on WhatsApp →
            </a>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2">
            <MapPin className="w-6 h-6 text-[#1B3B73]" />
            <h2 className="text-base font-bold text-[#0F172A] font-display">Ahmedabad Plant</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{SITE_CONFIG.address.full}</p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#1B3B73]" />
            <h2 className="text-base font-bold text-[#0F172A] font-display">Working Hours</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{SITE_CONFIG.hours[lang]}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0F172A] font-display mb-2">
              Send Us a Message
            </h2>
            <p className="text-base text-[#475569] mb-6">
              Leave your details and our team will call you back within 10 minutes during working hours.
            </p>
            {sent ? (
              <div role="status" aria-live="polite" className="p-5 rounded-xl bg-[#EFF4FA] border border-[#1B3B73]/30 text-base text-[#0F172A] flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#1B3B73] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1B3B73]">Message Sent Successfully</p>
                  <p className="text-sm text-[#334155] mt-1">
                    Our Ahmedabad desk will call or WhatsApp you within 10 minutes.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:bg-white focus:border-[#1B3B73]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="98250 12345"
                      className="w-full min-h-[48px] px-4 py-2.5 text-base font-mono bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:bg-white focus:border-[#1B3B73]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-city" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                      City
                    </label>
                    <input
                      id="contact-city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:bg-white focus:border-[#1B3B73]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                    Vehicle Details / Question *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share vehicle model, year, location, or any question..."
                    className="w-full px-4 py-3 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:bg-white focus:border-[#1B3B73]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[52px] px-6 py-3.5 text-base font-bold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Embedded Facility Map */}
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-[#E2E8F0]">
              <h2 className="text-lg font-bold text-[#0F172A] font-display">
                Visit Our Ahmedabad Scrapping Plant
              </h2>
              <p className="text-sm text-[#475569]">{SITE_CONFIG.address.area}</p>
            </div>
            <iframe
              title="Movish Recycling LLP Ahmedabad Facility Location Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.30%2C22.92%2C72.48%2C23.06&layer=mapnik&marker=22.9875%2C72.3812"
              className="w-full h-[380px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

export function PrivacyPolicyPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Privacy Policy', path: `${prefix}/privacy-policy/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Privacy Policy & DPDP Data Consent | Movish Recycling LLP"
        description="How Movish Recycling LLP collects, secures, and uses your contact details, RC copies, and KYC documents under India’s Digital Personal Data Protection Act."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[820px] mx-auto px-4 sm:px-6 py-10 space-y-6 text-sm text-[#334155] leading-relaxed">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">Privacy Policy</h1>
        <p className="text-xs text-[#64748B]">Effective Date: November 2026 · Entity: {SITE_CONFIG.brandName}</p>
        <p>
          Movish Recycling LLP respects your privacy and handles personal data in accordance with India’s Digital Personal Data Protection (DPDP) Act and MoRTH Registered Vehicle Scrapping Facility (RVSF) record-keeping mandates.
        </p>
        <h2 className="text-lg font-bold text-[#0F172A] pt-2">1. Information we collect</h2>
        <p>
          When you request an indicative scrap estimate or book pickup, we collect your name, mobile number, vehicle details (registration number, make, model, fuel, year, condition), city/pincode, and — at pickup — statutory KYC & RC documents required by Vahan for legal RC deregistration.
        </p>
        <h2 className="text-lg font-bold text-[#0F172A] pt-2">2. Consent for calls, SMS & WhatsApp</h2>
        <p>
          By ticking the consent checkbox on our estimate or enquiry forms, you explicitly consent to Movish Recycling LLP contacting you via phone call, SMS, or WhatsApp to provide your quote, verify documents, coordinate doorstep pickup, and share live 4-stage scrapping status alerts.
        </p>
        <h2 className="text-lg font-bold text-[#0F172A] pt-2">3. Document security & statutory retention</h2>
        <p>
          Copies of RC, PAN, Aadhaar, and bank details are used strictly for Vahan RVSF portal verification, NEFT/IMPS/UPI disbursement, and MoRTH audit compliance. We never sell or rent customer contact data to third-party telemarketers. To request correction or erasure of non-statutory marketing records, email{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#1B3B73] underline">
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </section>
    </Layout>
  );
}

export function TermsPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Terms & Discount T&C', path: `${prefix}/terms/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Terms of Service & New-Vehicle Discount T&C | Movish"
        description="Official terms for indicative scrap quotes, 30-minute verified bank payment standard, and OEM/dealer new-vehicle scrappage discount T&C in Gujarat."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[820px] mx-auto px-4 sm:px-6 py-10 space-y-6 text-sm text-[#334155] leading-relaxed">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
          Terms of Service & New-Vehicle Discount T&C
        </h1>
        <p className="text-xs text-[#64748B]">Last Updated: November 2026 · {SITE_CONFIG.brandName}</p>

        <h2 className="text-lg font-bold text-[#0F172A] pt-2">1. Indicative Online Estimates</h2>
        <p>
          All scrap valuations displayed on this website or shared initially via WhatsApp are <strong>indicative</strong> and valid for 48 hours. Final payout is determined strictly after physical vehicle inspection, weighbridge verification (where applicable), verification of completeness (engine, battery, wheels, catalytic unit), and Vahan NCRB/hypothecation clearance.
        </p>

        <h2 className="text-lg font-bold text-[#0F172A] pt-2">2. Definition of Instant Bank Payment</h2>
        <p>{SITE_CONFIG.paymentDefinition.en}</p>

        <h2 className="text-lg font-bold text-[#0F172A] pt-2">3. New-Vehicle Scrappage Discount Terms & Conditions</h2>
        <p>{SITE_CONFIG.newVehicleDiscountTerms.summaryEn}</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Who funds it:</strong> Road-tax rebates and registration fee waivers are governed by Gujarat State Transport Department & MoRTH notifications. OEM/dealer discounts are funded solely by participating vehicle manufacturers and authorised dealerships.
          </li>
          <li>
            <strong>Validity:</strong> Your Vahan Certificate of Deposit (CoD) remains valid for 2 years from issuance and must be submitted to the dealer BEFORE generating the new-vehicle RTO tax challan.
          </li>
          <li>
            <strong>Eligible brands:</strong> {SITE_CONFIG.newVehicleDiscountTerms.partnerBrands.join(', ')} (exact bonus varies by model and active quarterly OEM circular).
          </li>
        </ul>
      </section>
    </Layout>
  );
}
