'use client';

import { useState } from 'react';

const DEFAULT_RENT = 750;
const DEFAULT_PERCENT = 5;

function money(value: number) {
  const [dollars, cents] = Math.max(0, value).toFixed(2).split('.');
  const withCommas = dollars.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `$${withCommas}.${cents}`;
}

function splitFee(rent: number, percent: number) {
  const total = Math.max(0, rent) * (percent / 100);
  return { retain: total * 0.7, cost: total * 0.3 };
}

export function PricingCalculator() {
  const [rent, setRent] = useState(DEFAULT_RENT);
  const [percent, setPercent] = useState(DEFAULT_PERCENT);
  const { retain, cost } = splitFee(rent, percent);

  return (
    <div className="flex h-full flex-col rounded-[22px] border border-[#dfebe6] bg-white p-6 sm:p-[34px]">
      <h3 className="text-[22px] font-bold tracking-[-0.045em]">Calculate your service fee</h3>
      <label className="mt-6 block text-[13px] font-bold text-[#17332e]">
        Weekly rent (AUD)
        <input
          type="number"
          min={0}
          value={rent}
          onChange={(event) => setRent(Math.max(0, Number(event.target.value) || 0))}
          className="mt-2 w-full rounded-[10px] border border-[#dfebe6] bg-white px-3 py-3 text-[15px] font-medium outline-none focus:border-[#0eaa7c]"
        />
      </label>
      <label className="mt-5 block text-[13px] font-bold text-[#17332e]">
        Your management fee: <span>{percent.toFixed(1)}%</span>
        <input
          type="range"
          min={4}
          max={12}
          step={0.5}
          value={percent}
          onChange={(event) => setPercent(Number(event.target.value))}
          className="mt-3 w-full accent-[#0eaa7c]"
        />
      </label>
      <div className="mt-5 flex h-9 overflow-hidden rounded-lg text-[12px] font-bold">
        <span className="flex w-[70%] items-center justify-center bg-[#0eaa7c] text-white">70% · Your agency</span>
        <span className="flex w-[30%] items-center justify-center bg-[#d7f3e6] text-[#065f4b]">30%</span>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <span className="text-[12px] text-[#63746e]">Your agency retains / week</span>
          <div className="mt-1 text-[28px] font-extrabold tracking-[-0.04em]">{money(retain)}</div>
        </div>
        <div>
          <span className="text-[12px] text-[#63746e]">CROSSUB fee / week</span>
          <div className="mt-1 text-[28px] font-extrabold tracking-[-0.04em]">{money(cost)}</div>
        </div>
      </div>
      <p className="mt-auto pt-4 text-[12px] leading-[1.6] text-[#788780]">
        Illustrative only. Excludes GST, letting fees, additional charges and operating expenses. Minimum eligible PM
        fee: 4% + GST.
      </p>
    </div>
  );
}
