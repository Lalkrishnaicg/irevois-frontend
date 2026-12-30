import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Policy } from '@/components/sections/Policy';
import { policies } from '@/content/pages/legal';

/** Legal pages sit at the top level: /privacy-policy. Any address without a page also arrives here, and gets the 404 page. */
type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return policies.find((policy) => policy.slug === slug);
};

export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const policy = await find(props);
  if (!policy) return {};
  return {
    title: `${policy.title} — Irévois`,
    description: policy.text,
    ...(policy.draft && { robots: { index: false, follow: false } }),
  };
}

export default async function Page(props: Props) {
  const policy = await find(props);
  if (!policy) notFound();
  return <Policy policy={policy} others={policies.filter((item) => item !== policy)} />;
}
