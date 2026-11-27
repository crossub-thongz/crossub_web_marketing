import type { Metadata } from 'next';
import { headers } from 'next/headers';

import { InspectionPrices } from '@/components/site/inspection-prices';
import { PricingCalculator } from '@/components/site/pricing-calculator';
import { PricingFaqs } from '@/components/site/pricing-faqs';
import { regionFromHeader, registerHref, withRegion } from '@/lib/regions';
import { company, siteLinks } from '@/lib/site-links';

export const metadata: Metadata = {
  title: 'Pricing – Free Property Management Software | CROSSUB',
  description:
    'Manage your properties with powerful software and CROS AI. Add professional support whenever your agency needs it.',
};

const primaryButton =
  'inline-flex items-center justify-center rounded-[10px] border border-[#0eaa7c] bg-[#0eaa7c] px-5 py-[13px] text-[13px] font-bold text-white transition-colors hover:bg-[#078e68]';

const ghostButton =
  'inline-flex items-center justify-center rounded-[10px] border border-[#dfebe6] bg-white px-5 py-[13px] text-[13px] font-bold transition-colors hover:bg-[#ecfaf4]';

const eyebrow = 'text-[11px] font-extrabold tracking-[0.15em] text-[#008e67] uppercase';

const FREE_BENEFITS = [
  { icon: '✳', title: 'CROS AI assistant', body: 'Intelligent help with everyday tasks.' },
  { icon: '▦', title: 'Property management CRM', body: 'Properties, tenancies and people.' },
  { icon: '▤', title: 'Inspection app', body: 'Conduct inspections and prepare reports.' },
  { icon: '⌁', title: 'Leasing & maintenance', body: "Manage your team's workflows." },
  { icon: '♧', title: 'Client portals', body: 'Connect landlords and tenants.' },
  { icon: '↗', title: 'Real market data', body: 'Access available market insights.' },
] as const;

const COMPARISON = [
  ['Software subscription', '$0', '$0', '$0'],
  ['CROS AI', '✓', '✓', '✓'],
  ['Property management CRM', '✓', '✓', '✓'],
  ['Inspection app', '✓', '✓', '✓'],
  ['Leasing & maintenance tools', '✓', '✓', '✓'],
] as const;

const SUPPORT_ROWS = [
  ['On-site inspections', 'Your team', 'Pay per booking', '5 included*'],
  ['Tenant communication', 'Your team', 'Your team', 'CROSSUB*'],
  ['Leasing & maintenance coordination', 'Your team', 'Your team', 'CROSSUB*'],
  ['Service fees', '$0', 'From $75', '30% of PM fee'],
] as const;

const FAQS = [
  {
    question: 'Is CROSSUB really free?',
    answer:
      'Our core property management software, integrated inspection app, real market data and currently available CROS AI features are offered without subscription fees.',
  },
  {
    question: 'Do I need to purchase any services?',
    answer: 'No. Your agency can use our free software independently. Professional services are optional.',
  },
  {
    question: 'Is the inspection app free?',
    answer:
      'Yes. It is included in our free offering and works together with the CROSSUB CRM. Professional on-site inspections are separate paid services.',
  },
  {
    question: 'Are there any additional charges?',
    answer:
      'Charges may apply to optional professional services and chargeable third-party products or services. Applicable fees are disclosed before you commit.',
  },
  {
    question: 'How is the Full Service fee calculated?',
    answer:
      "The service fee is 30% of your agency's property management fee, plus GST. Other agreed service fees may apply.",
  },
  {
    question: 'Will CROSSUB always be free?',
    answer:
      'Our free software reflects our current pricing policy. Future changes will be communicated in advance under applicable terms and legal requirements. New charges will not apply retrospectively.',
  },
  {
    question: 'Will CROSSUB take over my clients?',
    answer:
      'No. Using the software does not transfer your client relationships, management agreements or rent roll.',
  },
] as const;

const WHY = [
  { icon: '▦', title: 'Free technology' },
  { icon: '✳', title: 'Optional support' },
  { icon: '◇', title: 'Your rent roll' },
] as const;

function CheckCell({ value }: { value: string }) {
  if (value === '✓') return <span className="font-extrabold text-[#0eaa7c]">✓</span>;
  return value;
}

export default async function ServicePricingPage() {
  const region = regionFromHeader(await headers());
  const startFree = registerHref(region);
  const helpHref = withRegion(region, siteLinks.help);

  return (
    <main className="bg-white text-[15px] text-[#17332e]">
      <section className="-mt-[8vh] bg-[radial-gradient(ellipse_at_50%_4%,#e7faf1,transparent_55%)] px-6 pt-8 pb-16 text-center md:px-10 md:pt-10 md:pb-20">
        <div className="mx-auto max-w-[1180px]">
          <span className={eyebrow}>Simple, transparent pricing</span>
          <h1 className="mx-auto mt-[18px] max-w-[900px] text-[clamp(42px,5vw,65px)] leading-[1.11] font-bold tracking-[-0.045em]">
            Free property
            <br />
            management software.
          </h1>
          <p className="mt-3 text-[clamp(22px,3vw,30px)] font-medium tracking-[-0.03em] text-[#0eaa7c]">
            Start free. Only pay when you need us.
          </p>
          <p className="mx-auto mt-4 max-w-[630px] text-[17px] leading-[1.7] text-[#63746e]">
            Manage your properties with powerful software and CROS AI. Add professional support whenever your agency
            needs it.
          </p>
        </div>
      </section>

      <section id="free" className="scroll-mt-28 px-6 pb-16 md:px-[30px] md:pb-[100px]">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 rounded-[25px] border border-[#b7e5d1] bg-[linear-gradient(125deg,#f0fcf6_0%,#fff_63%)] p-7 shadow-[0_24px_60px_rgba(15,90,60,0.05)] sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[55px] lg:p-[45px_50px]">
          <div>
            <span className={eyebrow}>Self Manage · Free Software</span>
            <p className="mt-4 text-[56px] leading-none font-extrabold tracking-[-0.05em]">
              $0 <small className="text-[15px] font-medium tracking-normal text-[#63746e]">/ month</small>
            </p>
            <h2 className="mt-4 text-[32px] leading-[1.15] font-bold tracking-[-0.045em] sm:text-[39px]">
              Your properties. Your team.
              <br />
              Our technology.
            </h2>
            <p className="mt-3 leading-[1.7] text-[#63746e]">
              Manage your rent roll with your own team. No paid professional service required.
            </p>
            <a className={`${primaryButton} mt-6`} href={startFree} rel="noopener noreferrer">
              Get started — free
            </a>
            <p className="mt-[13px] text-[12px] leading-[1.6] text-[#7d8984]">
              No software subscription fee under our current offering. Third-party charges may apply.
            </p>
          </div>
          <div className="grid gap-[14px] sm:grid-cols-2">
            {FREE_BENEFITS.map((item) => (
              <div key={item.title} className="min-h-[115px] rounded-[14px] border border-[#e1eee8] bg-white p-[19px]">
                <span className="text-[20px] text-[#0eaa7c]">{item.icon}</span>
                <strong className="mt-[9px] mb-1 block text-[14px]">{item.title}</strong>
                <small className="leading-[1.5] text-[#63746e]">{item.body}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-28 border-y border-[#edf1ef] bg-[#f9fbfa] px-6 py-16 md:px-[30px] md:py-[85px]">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-[42px] text-center">
            <span className={eyebrow}>Only when you need extra hands</span>
            <h2 className="mt-3 text-[clamp(32px,4vw,43px)] font-bold tracking-[-0.045em]">
              Two optional paid services.
            </h2>
            <p className="mx-auto max-w-[620px] leading-[1.7] text-[#63746e]">
              The same free software. The flexibility to choose your support.
            </p>
          </div>
          <div className="grid gap-[22px] lg:grid-cols-2">
            <article className="flex min-h-0 flex-col rounded-[22px] border border-[#98d9be] bg-white p-6 shadow-[0_20px_50px_rgba(10,90,60,0.07)] sm:p-[34px] lg:min-h-[465px]">
              <span className="text-[10px] font-extrabold tracking-[0.1em] text-[#08845e] uppercase">
                01 · Pay as you go
              </span>
              <h3 className="mt-[5px] mb-2.5 text-[25px] font-bold tracking-[-0.045em]">Inspection Only</h3>
              <p className="leading-[1.65] text-[#63746e]">
                Our inspectors visit the property and prepare the report. You manage everything else.
              </p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                <div className="text-[32px] font-extrabold tracking-[-0.06em]">
                  <small className="text-[13px] font-medium tracking-normal text-[#63746e]">From </small>
                  $75 <small className="text-[13px] font-medium tracking-normal text-[#63746e]">/ inspection</small>
                </div>
                <span className="text-[12px] text-[#7d8984]">Ex GST</span>
              </div>
              <ul className="mt-[22px] mb-auto text-[14px]">
                {['Entry and Final inspections', 'Routine inspections', 'Open home inspections', 'Pay per booking'].map(
                  (item) => (
                    <li key={item} className="flex gap-2.5 py-2">
                      <span className="font-extrabold text-[#0eaa7c]">✓</span>
                      {item}
                    </li>
                  ),
                )}
              </ul>
              <a className={`${ghostButton} mt-[25px] self-start`} href="#inspection-prices">
                View inspection prices
              </a>
            </article>

            <article className="flex min-h-0 flex-col rounded-[22px] border border-[#dfebe6] bg-white p-6 sm:p-[34px] lg:min-h-[465px]">
              <span className="text-[10px] font-extrabold tracking-[0.1em] text-[#08845e] uppercase">
                02 · Ongoing support
              </span>
              <h3 className="mt-[5px] mb-2.5 text-[25px] font-bold tracking-[-0.045em]">Full Service</h3>
              <p className="leading-[1.65] text-[#63746e]">
                We work alongside your agency to support day-to-day property management operations.
              </p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                <div className="text-[32px] font-extrabold tracking-[-0.06em]">
                  30% <small className="text-[13px] font-medium tracking-normal text-[#63746e]">of your PM fee</small>
                </div>
                <span className="text-[12px] text-[#7d8984]">+ GST</span>
              </div>
              <ul className="mt-[22px] mb-auto text-[14px]">
                {[
                  'Day-to-day tenancy communication',
                  'Leasing and maintenance coordination',
                  '5 included inspections per property, per year',
                  'Management support under an agreed scope',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 py-2">
                    <span className="font-extrabold text-[#0eaa7c]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a className={`${ghostButton} mt-[25px] self-start`} href="#full-inclusions">
                View Full Service details
              </a>
            </article>
          </div>
          <p className="mt-6 text-center text-[12px] leading-[1.6] text-[#788780]">
            Paid service prices in AUD. Service availability depends on location.
          </p>
        </div>
      </section>

      <section id="comparison" className="scroll-mt-28 px-6 py-16 md:px-[30px] md:py-[85px]">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-8 text-center">
            <span className={eyebrow}>One platform. Your choice.</span>
            <h2 className="mt-3 text-[clamp(32px,4vw,43px)] font-bold tracking-[-0.045em]">Find the right support.</h2>
          </div>
          <div className="overflow-x-auto rounded-[15px] border border-[#dfebe6]">
            <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="bg-[#f4f8f6]">
                  <th className="px-[18px] py-4 font-bold" />
                  <th className="px-[18px] py-4 text-center font-bold">Self Manage</th>
                  <th className="px-[18px] py-4 text-center font-bold">Inspection Only</th>
                  <th className="px-[18px] py-4 text-center font-bold">Full Service</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row[0]} className="border-t border-[#edf1ef]">
                    <td className="px-[18px] py-[13px]">{row[0]}</td>
                    {row.slice(1).map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className="px-[18px] py-[13px] text-center">
                        <CheckCell value={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-[#edf1ef] bg-[#f7faf8]">
                  <td colSpan={4} className="px-[18px] py-3 text-[12px] font-extrabold tracking-[0.08em] text-[#53715e] uppercase">
                    Professional support
                  </td>
                </tr>
                {SUPPORT_ROWS.map((row) => (
                  <tr key={row[0]} className="border-t border-[#edf1ef]">
                    <td className="px-[18px] py-[13px] font-medium">{row[0]}</td>
                    {row.slice(1).map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className="px-[18px] py-[13px] text-center">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12px] leading-[1.6] text-[#788780]">
            *Subject to annual inspection allowances and agreed service scope. Additional charges may apply.
          </p>
        </div>
      </section>

      <section id="inspection-prices" className="scroll-mt-28 bg-[#f9fbfa] px-6 py-16 md:px-[30px] md:py-[90px]">
        <div className="mx-auto grid max-w-[1180px] items-start gap-10 lg:grid-cols-[320px_1fr] lg:gap-[45px]">
          <div>
            <span className={eyebrow}>Inspection Only · Price list</span>
            <h2 className="mt-2.5 text-[35px] font-bold tracking-[-0.045em]">
              Clear pricing,
              <br />
              by property type.
            </h2>
            <p className="leading-[1.7] text-[#63746e]">Professional on-site inspections, whenever you need them.</p>
          </div>
          <div>
            <InspectionPrices />
            <p className="mt-[17px] text-[12px] leading-[1.6] text-[#788780]">
              All amounts in AUD, excluding GST. These prices apply to on-site inspection services, not the free
              inspection app.
            </p>
          </div>
        </div>
      </section>

      <section id="full-inclusions" className="scroll-mt-28 px-6 py-16 md:px-[30px] md:py-[90px]">
        <div className="mx-auto max-w-[1180px]">
          <span className={eyebrow}>Full Service</span>
          <h2 className="mt-3 max-w-[720px] text-[clamp(32px,4vw,43px)] font-bold tracking-[-0.045em]">
            More support.
            <br />
            Keep your client relationships.
          </h2>
          <p className="mt-3 max-w-[640px] leading-[1.7] text-[#63746e]">
            Pay 30% of your property management fee, not 30% of the rental income.
          </p>
          <div className="mt-8 grid items-stretch gap-[22px] lg:grid-cols-2">
            <PricingCalculator />
            <div className="flex h-full flex-col rounded-[22px] border border-[#dfebe6] bg-[#f6faf8] p-6 sm:p-[34px]">
              <span className={eyebrow}>Included annually</span>
              <h3 className="mt-3 text-[25px] font-bold tracking-[-0.045em]">5 inspections per property.</h3>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  ['1', 'Entry'],
                  ['1', 'Final'],
                  ['3', 'Routine'],
                ].map(([count, label]) => (
                  <div key={label} className="rounded-2xl border border-[#dfebe6] bg-white p-4 text-center">
                    <b className="block text-[28px] font-extrabold tracking-[-0.05em] text-[#0eaa7c]">{count}</b>
                    <span className="text-[14px] font-bold">{label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[12px] leading-[1.6] text-[#788780]">
                Additional inspections are charged at applicable rates. Open home inspections are subject to your
                service arrangement.
              </p>
              <hr className="my-6 border-[#dfebe6]" />
              <h3 className="text-[20px] font-bold tracking-[-0.04em]">Additional service fees</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#63746e]">
                Letting, maintenance work and other agreed services are charged separately where applicable.
              </p>
              <a className={`${ghostButton} mt-auto self-start pt-5`} href={`mailto:${company.salesEmail}`}>
                Talk to sales
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-8 md:px-[30px]">
        <div className="mx-auto max-w-[1180px] rounded-[22px] border border-[#d5e5d8] bg-[#eff6ef] px-6 py-10 text-center sm:px-10">
          <span className={eyebrow}>Our business model</span>
          <h2 className="mt-3 text-[clamp(32px,4vw,43px)] font-bold tracking-[-0.045em]">Why is CROSSUB free?</h2>
          <p className="mx-auto mt-4 max-w-[640px] leading-[1.7] text-[#63746e]">
            We make property management technology accessible to agencies of all sizes. Our business earns revenue from
            optional professional services, while your agency can use our current free software independently.
          </p>
          <div className="mx-auto mt-8 grid max-w-[720px] gap-4 sm:grid-cols-3">
            {WHY.map((item) => (
              <div key={item.title}>
                <span className="text-[24px] text-[#0eaa7c]">{item.icon}</span>
                <strong className="mt-2 block text-[14px]">{item.title}</strong>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[12px] leading-[1.6] text-[#788780]">
            Using CROSSUB does not transfer your rent roll or client relationships.
          </p>
        </div>
      </section>

      <section id="faq" className="scroll-mt-28 px-6 py-16 md:px-[30px] md:py-[80px]">
        <div className="mx-auto max-w-[800px]">
          <span className={eyebrow}>Good to know</span>
          <h2 className="mt-3 text-[clamp(32px,4vw,43px)] font-bold tracking-[-0.045em]">
            Frequently asked questions.
          </h2>
          <PricingFaqs items={FAQS} />
          <a className="mt-6 inline-flex font-bold text-[#0eaa7c]" href={helpHref}>
            Visit our Help Centre
          </a>
        </div>
      </section>

      <section className="px-6 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[1180px]">
          <span className={eyebrow}>Flexible from day one</span>
          <h2 className="mt-3 mb-[15px] text-[32px] font-bold tracking-[-0.045em] sm:text-[38px]">
            Use the software free.
            <br />
            Call us in when you need support.
          </h2>
          <p className="mb-[26px] text-[#63746e]">Start managing your properties your way.</p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a className={primaryButton} href={startFree} rel="noopener noreferrer">
              Start for free
            </a>
            <a className={ghostButton} href={`mailto:${company.salesEmail}`}>
              Talk to sales
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
