import type { Metadata } from 'next';
import { LineupPage } from '@/components/catalog-pages';

export const metadata: Metadata = {
  title: 'The Lineup | ZEST™ Citrus Water',
  description: 'Explore the ZEST citrus water lineup and find your flavor among Electric Lime, Orange Rush, and Blue Razz.',
};

export default function Page() {
  return <LineupPage />;
}
