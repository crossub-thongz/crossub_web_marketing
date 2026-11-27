import { headers } from 'next/headers';

import { Wordmark } from '@/components/site/logo';
import { RegionSelector } from '@/components/site/region-selector';
import { offersServices, regionFromHeader, withRegion } from '@/lib/regions';
import { company, siteLinks } from '@/lib/site-links';

const COLUMNS = [
  {
    title: 'Software',
    links: [
      { label: 'Property Management', href: siteLinks.home },
      { label: 'CROS AI', href: siteLinks.software },
      { label: 'Inspection App', href: '/#crossub-app' },
      { label: 'Tenant Portal', href: '/#tenant-portal' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Inspection Only', href: siteLinks.inspections },
      { label: 'Full Service', href: siteLinks.fullService },
      { label: 'Maintenance Support', href: siteLinks.propertyServices },
      { label: 'Pricing', href: siteLinks.pricing },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: siteLinks.about },
      { label: 'Why CROSSUB', href: '/#why' },
      { label: 'Contact Us', href: siteLinks.contact },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQs', href: siteLinks.help },
      { label: 'Privacy Policy', href: siteLinks.privacy },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
] as const;

export async function SiteFooter() {
  const year = new Date().getFullYear();
  const region = regionFromHeader(await headers());
  const columns = COLUMNS.map((column) => {
    if (column.title !== 'Services' || offersServices(region)) return column;
    return {
      ...column,
      links: column.links.filter((link) => link.href === siteLinks.pricing),
    };
  });
  const home = withRegion(region, '/#top');

  return (
    <footer className="relative bg-[#194778] text-white">
      <svg
        className="absolute -top-16 left-0 h-16 w-full text-[#194778] md:-top-24 md:h-24"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M0,72 C220,110 380,18 620,36 C860,54 980,98 1180,58 C1320,30 1380,42 1440,24 L1440,100 L0,100 Z"
        />
      </svg>
      <div className="mx-auto grid w-full max-w-[1480px] gap-12 px-6 py-14 md:px-10 md:py-16 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <a href={home} aria-label="CROSSUB home" className="inline-block rounded-md">
            <Wordmark className="h-11 brightness-0 invert" />
          </a>
          <p className="mt-4 max-w-[240px] text-[15px] leading-[1.5] text-white/80">
            Free Software. Free AI. Your Way to Manage.
          </p>
          <div className="mt-8 space-y-5 text-[15px] leading-[1.6]">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.08em] text-[#7DDCB8] uppercase">Get in touch</p>
              <a className="mt-2 block hover:text-white" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </div>
            <div>
              <p className="text-[13px] font-semibold tracking-[0.08em] text-[#7DDCB8] uppercase">Sales & Onboarding</p>
              <a className="block hover:text-white" href={`mailto:${company.salesEmail}`}>
                {company.salesEmail}
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-[15px] font-semibold">{column.title}</h2>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={withRegion(region, link.href)}
                      className="inline-flex min-h-11 items-center text-[15px] text-white/75 hover:text-white sm:min-h-0 sm:py-1"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-3 px-6 pb-8 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p className="text-[13px] text-white/60">© {year} CROSSUB. All rights reserved.</p>
        <RegionSelector tone="onDark" placement="up" />
      </div>
    </footer>
  );
}
