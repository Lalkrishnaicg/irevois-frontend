import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Article } from '@/components/sections/Article';
import { Closing } from '@/components/sections/Closing';
import { MoreArticles } from '@/components/sections/MoreArticles';
import { allArticles, blogPage } from '@/content/pages/blog';

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return allArticles.find((article) => article.slug === slug);
};

export function generateStaticParams() {
  return allArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const article = await find(props);
  return article ? { title: `${article.title} — Irévois`, description: article.text } : {};
}

export default async function Page(props: Props) {
  const article = await find(props);
  if (!article) notFound();

  // The three that follow this one, starting again from the top at the end of the list.
  const at = allArticles.indexOf(article);
  const next = [...allArticles.slice(at + 1), ...allArticles.slice(0, at)].slice(0, 3);

  return (
    <>
      <Article article={article} />
      <MoreArticles items={next} />
      <Closing content={blogPage.closing} />
    </>
  );
}
