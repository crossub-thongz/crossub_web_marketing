import type { Metadata } from 'next';
import { headers } from 'next/headers';

import { HomePage } from '@/components/site/home-page';
import { regionFromHeader } from '@/lib/regions';

export const metadata: Metadata = {
  title: 'Free Property Management Software | CROSSUB',
  description:
    'Free property management software and CRM for your agency, powered by CROS AI. Add inspection or full-service support whenever you need it.',
};

export default async function Page() {
  const region = regionFromHeader(await headers());
  return <HomePage region={region} />;
}
