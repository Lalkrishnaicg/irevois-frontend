import type { Metadata } from 'next';
import { Articles } from '@/components/sections/Articles';
import { Closing } from '@/components/sections/Closing';
import { Journal } from '@/components/sections/Journal';
import { blogPage as page } from '@/content/pages/blog';

export const metadata: Metadata = page.meta;

type Props = { searchParams: Promise<{ page?: string | string[] }> };

export default async function Page({ searchParams }: Props) {
  const { page: number } = await searchParams;
  return (
    <>
      <Journal content={page.journal} />
      <Articles items={page.articles} page={Number(number)} path="/blog" />
      <Closing content={page.closing} />
    </>
  );
}
