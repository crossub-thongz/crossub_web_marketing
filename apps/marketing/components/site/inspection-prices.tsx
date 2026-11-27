'use client';

import { useState } from 'react';

import { company } from '@/lib/site-links';

const TABS = [
  { id: 'entry', label: 'Entry / Final' },
  { id: 'routine', label: 'Routine' },
  { id: 'open', label: 'Open home' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const APARTMENT = [
  ['Studio', '$75'],
  ['1 bedroom', '$95'],
  ['2 bedrooms', '$110'],
  ['3 bedrooms', '$130'],
  ['4 bedrooms', '$150'],
  ['5 bedrooms', '$150'],
] as const;

const HOUSE = [
  ['Studio', '$75'],
  ['1 bedroom', '$110'],
  ['2 bedrooms', '$130'],
  ['3 bedrooms', '$150'],
  ['4 bedrooms', '$165'],
  ['5 bedrooms', 'By quotation'],
  ['6+ bedrooms', 'By quotation'],
] as const;

function PriceTable({ title, rows }: { title: string; rows: readonly (readonly [string, string])[] }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[15px] border border-[#dfebe6] bg-white">
      <h3 className="min-h-[67px] px-[19px] py-[19px] pb-[17px] text-[14px] font-bold tracking-[-0.02em]">{title}</h3>
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr>
            <th className="bg-[#f4f8f6] px-[18px] py-3 text-left text-[10px] font-medium tracking-[0.09em] text-[#819089] uppercase">
              Bedrooms
            </th>
            <th className="bg-[#f4f8f6] px-[18px] py-3 text-left text-[10px] font-medium tracking-[0.09em] text-[#819089] uppercase">
              Price (ex GST)
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([bedrooms, price], index) => (
            <tr key={bedrooms} className={index % 2 === 1 ? 'bg-[#fbfdfc]' : undefined}>
              <td className="border-t border-[#edf2ef] px-[18px] py-[13px]">{bedrooms}</td>
              <td className="border-t border-[#edf2ef] px-[18px] py-[13px] font-bold">{price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function InspectionPrices() {
  const [tab, setTab] = useState<TabId>('entry');

  return (
    <div>
      <div className="mb-5 inline-flex rounded-[11px] bg-[#f1f5f3] p-1 max-[550px]:flex max-[550px]:w-full" role="tablist" aria-label="Inspection type">
        {TABS.map((item) => {
          const active = item.id === tab;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`rounded-lg px-[19px] py-[11px] text-[13px] max-[550px]:flex-1 max-[550px]:px-1.5 ${
                active ? 'bg-white font-extrabold text-[#065f4b] shadow-[0_2px_8px_#d9e4df]' : 'text-[#667771]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <div className={tab === 'entry' ? undefined : 'invisible'} inert={tab !== 'entry'}>
          <div className="grid items-stretch gap-[15px] md:grid-cols-2">
            <PriceTable title="Apartment · Unit · Townhouse · Studio" rows={APARTMENT} />
            <PriceTable title="House" rows={HOUSE} />
          </div>
        </div>

        {tab === 'routine' ? (
          <div className="absolute inset-0 flex flex-col items-start justify-center rounded-[14px] border border-[#d5e9df] bg-[#f7fcf9] p-[22px]">
            <h3 className="text-[16px] font-bold tracking-[-0.02em]">Routine inspection</h3>
            <p className="mt-2 text-[14px] leading-[1.65] text-[#63746e]">
              Current rates to be confirmed. Please refer to the approved inspection price schedule.
            </p>
            <a
              href={`mailto:${company.salesEmail}`}
              className="mt-4 inline-flex items-center justify-center rounded-[10px] border border-[#dfebe6] bg-white px-5 py-[13px] text-[13px] font-bold hover:bg-[#ecfaf4]"
            >
              Ask for a quote ↗
            </a>
          </div>
        ) : null}

        {tab === 'open' ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[14px] border border-[#d5e9df] bg-[#f7fcf9] px-6 py-10 text-center">
            <span className="text-[11px] font-extrabold tracking-[0.15em] text-[#008e67] uppercase">
              Open home inspection
            </span>
            <div className="mt-3 text-[40px] font-extrabold tracking-[-0.05em]">
              $55 <small className="text-[13px] font-medium tracking-normal text-[#63746e]">/ inspection · ex GST</small>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
