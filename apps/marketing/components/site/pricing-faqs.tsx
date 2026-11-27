'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function PricingFaqs({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  const [open, setOpen] = useState<boolean[]>(() => items.map((_, index) => index === 0));

  return (
    <div className="mt-6">
      {items.map((item, index) => (
        <details
          key={item.question}
          className="border-b border-[#edf1ef] py-4"
          open={open[index]}
          onToggle={(event) => {
            const next = event.currentTarget.open;
            setOpen((current) => {
              if (current[index] === next) return current;
              const copy = [...current];
              copy[index] = next;
              return copy;
            });
          }}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown
              aria-hidden
              className={`size-5 shrink-0 text-[#0eaa7c] transition-transform ${open[index] ? 'rotate-180' : ''}`}
            />
          </summary>
          <p className="pt-2 leading-[1.7] text-[#63746e]">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
