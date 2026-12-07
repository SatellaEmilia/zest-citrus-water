import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FlavorPage } from '@/components/catalog-pages';
import { flavors } from '@/lib/catalog';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return flavors.map(({ slug }) => ({ slug }));
}

async function getFlavor(params: PageProps['params']) {
  const { slug } = await params;
  const flavor = flavors.find((entry) => entry.slug === slug);
  if (!flavor) notFound();
  return flavor;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const flavor = await getFlavor(params);
  return {
    title: `${flavor.name} | ZEST™ Citrus Water`,
    description: flavor.description,
  };
}

export default async function Page({ params }: PageProps) {
  return <FlavorPage flavor={await getFlavor(params)} />;
}
