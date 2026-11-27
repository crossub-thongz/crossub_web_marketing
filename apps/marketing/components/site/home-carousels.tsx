'use client';

import { Check, Home, PenLine, Settings } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

function Dots({
  count,
  index,
  onSelect,
  active,
}: {
  count: number;
  index: number;
  onSelect: (index: number) => void;
  active: string;
}) {
  return (
    <div className="mt-8 flex justify-center">
      <div className="inline-flex items-center gap-2 rounded-full bg-[#E4E7EE] px-3 py-2">
        {Array.from({ length: count }, (_, item) => (
          <button
            key={item}
            type="button"
            aria-label={`Show slide ${item + 1}`}
            aria-current={item === index}
            onClick={() => onSelect(item)}
            className={`h-2.5 rounded-full transition-all ${
              item === index ? `w-8 ${active}` : 'w-2.5 bg-[#C5CAD3]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function PeekCarousel({
  count,
  activeDot,
  auto = false,
  children,
}: {
  count: number;
  activeDot: string;
  auto?: boolean;
  children: ReactNode;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const lock = useRef(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  function go(next: number) {
    const root = scroller.current;
    const slide = root?.children[next] as HTMLElement | undefined;
    if (!root || !slide) return;
    lock.current = true;
    indexRef.current = next;
    setIndex(next);
    root.scrollTo({ left: slide.offsetLeft - root.offsetLeft, behavior: 'smooth' });
    window.setTimeout(() => {
      lock.current = false;
    }, 800);
  }

  useEffect(() => {
    if (!auto || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      go((indexRef.current + 1) % count);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [auto, paused, count]);

  function onScroll() {
    const root = scroller.current;
    const slide = root?.children[0] as HTMLElement | undefined;
    if (!root || !slide || lock.current) return;
    const gap = slide.nextElementSibling
      ? (slide.nextElementSibling as HTMLElement).offsetLeft - slide.offsetLeft - slide.offsetWidth
      : 0;
    const next = Math.min(count - 1, Math.max(0, Math.round(root.scrollLeft / (slide.offsetWidth + gap))));
    indexRef.current = next;
    setIndex(next);
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={scroller}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <Dots count={count} index={index} onSelect={go} active={activeDot} />
    </div>
  );
}

const AI_STEPS = [
  {
    title: 'AI reads the request',
    body: 'Understands emails, tenant messages, inspection notes and maintenance requests.',
    image: '/home/events.jpg?v=2',
  },
  {
    title: 'AI prepares the work',
    body: 'Prepares drafts, organises information and recommends the next steps across your property management workflows.',
    image: '/home/crm-b.jpg?v=2',
  },
  {
    title: 'Your team decides',
    body: 'Review, approve or adjust proposed actions before execution where approval is required. Your agency stays in control.',
    image: '/home/dashboard.jpg?v=2',
  },
] as const;

export function AiControl() {
  const [index, setIndex] = useState(0);

  return (
    <div>
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid">
          {AI_STEPS.map((step, stepIndex) => (
            <img
              key={step.title}
              src={step.image}
              alt=""
              aria-hidden={stepIndex !== index}
              className={`col-start-1 row-start-1 w-full rounded-[24px] shadow-[0_24px_50px_-20px_rgba(23,30,75,0.16)] transition-opacity duration-200 ease-out ${
                stepIndex === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
        <div>
          <ul className="space-y-6">
            {AI_STEPS.map((step, item) => (
              <li key={step.title}>
                <h3 className={`text-[18px] font-semibold ${item === index ? 'text-[#171E4B]' : 'text-[#171E4B]'}`}>
                  {step.title}
                </h3>
                <p className="mt-1 text-[16px] leading-[1.55] text-[#62697C]">{step.body}</p>
              </li>
            ))}
          </ul>
          <img src="/brand/cros.png" alt="" className="mt-4 ml-auto w-16" />
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <div className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-[#1A3358] p-1.5">
          {AI_STEPS.map((step, item) => (
            <button
              key={step.title}
              type="button"
              onClick={() => setIndex(item)}
              className={`rounded-full px-4 py-2 text-[14px] font-semibold ${
                item === index ? 'bg-[#10243F] text-white' : 'text-white/75'
              }`}
              aria-pressed={item === index}
            >
              {step.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const WHY = [
  {
    lead: '$0',
    title: 'Software subscription',
    body: 'No software subscription fee under our current offering.',
  },
  {
    lead: '2019',
    title: 'Built from real experience',
    body: 'Founded with hands-on property management expertise.',
  },
  {
    lead: 'AI included',
    title: 'Intelligence built in',
    body: 'Access currently available CROS AI features for free.',
  },
  {
    lead: 'Your choice',
    title: 'No mandatory paid services',
    body: 'Manage independently or add professional support.',
  },
] as const;

export function WhyShowcase() {
  return (
    <div className="mx-auto mt-12 max-w-[920px] rounded-[28px] border border-[#e4eeea] bg-white px-6 py-8 sm:px-10 sm:py-10">
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {WHY.map((item) => (
          <article key={item.lead}>
            <p className="text-[36px] leading-none font-bold tracking-[-0.04em] text-[#0eaa7c] sm:text-[44px]">
              {item.lead}
            </p>
            <h3 className="mt-4 text-[18px] font-bold text-[#171E4B]">{item.title}</h3>
            <p className="mt-1 max-w-[34ch] text-[15px] leading-[1.5] text-[#63746e]">{item.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

const PLATFORM = [
  {
    title: 'Properties',
    body: 'Owners, tenants, agents and activity in one clear property record.',
    icon: Home,
    className: 'top-[18%] left-[6%]',
  },
  {
    title: 'Maintenance',
    body: 'Requests, quotes, approvals and contractor work in one flow.',
    icon: Settings,
    className: 'top-[8%] right-[8%]',
  },
  {
    title: 'Inspections',
    body: 'Routine, entry, final and open inspections with connected reports.',
    icon: Check,
    className: 'bottom-[18%] left-[4%]',
  },
  {
    title: 'Leasing',
    body: 'Applications, onboarding, lease progress and vacating workflows.',
    icon: PenLine,
    className: 'right-[6%] bottom-[8%]',
  },
] as const;

export function PlatformShowcase() {
  const [index, setIndex] = useState(1);
  const topic = PLATFORM[index] ?? PLATFORM[1];

  return (
    <div className="mt-14 grid items-center gap-10 text-left lg:grid-cols-[1.1fr_0.9fr]">
      <div className="relative mx-auto w-full max-w-[520px]">
        <img src="/home/tablet.png?v=2" alt="" className="w-full" />
        {PLATFORM.map((item, itemIndex) => {
          const Icon = item.icon;
          const active = itemIndex === index;
          return (
            <button
              key={item.title}
              type="button"
              aria-label={item.title}
              aria-pressed={active}
              onMouseEnter={() => setIndex(itemIndex)}
              onFocus={() => setIndex(itemIndex)}
              className={`absolute grid size-16 place-items-center rounded-full shadow-md transition-colors duration-300 ease-out ${item.className} ${
                active ? 'bg-[#194778] text-white' : 'bg-[#E7FBF4] text-[#24C68D]'
              }`}
            >
              <Icon className="size-7" aria-hidden />
            </button>
          );
        })}
      </div>
      <div key={topic.title} className="caption-in">
        <h3 className="text-[36px] font-bold tracking-[-0.03em] text-[#171E4B]">{topic.title}</h3>
        <p className="mt-3 max-w-[360px] text-[20px] leading-[1.45] font-medium text-[#194778]">{topic.body}</p>
      </div>
    </div>
  );
}
