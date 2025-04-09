import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { locales } from '~/i18n/routing';
import WordPressPostDetailContextWrapper from '~/integrations/_wordpress/post-details/post-context-wrapper';
import { Page as MakeswiftPage } from '~/lib/makeswift';

import { getPostData } from './page-data';

interface Params {
  blogSlug: string;
  locale: string;
}

export function generateStaticParams(): Array<{ locale: string }> {
  return locales.map((locale) => ({ locale }));
}

interface Props {
  params: Promise<Params>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { blogSlug } = await props.params;
  const isTemplate = blogSlug === '__template__';

  try {
    const { data: wpApiResponse } = await getPostData(blogSlug, isTemplate);

    const { title, excerpt, featuredImage } = wpApiResponse.post;

    return {
      title,
      description: excerpt ? excerpt.replace(/<[^>]*>/g, '') : '',
      openGraph: {
        images: featuredImage.node?.sourceUrl ? [featuredImage.node.sourceUrl] : [],
      },
    };
  } catch {
    return {};
  }
}

export default async function Page(props: Props) {
  const { blogSlug, locale } = await props.params;
  const isTemplate = blogSlug === '__template__';

  try {
    const { data } = await getPostData(blogSlug, isTemplate);

    if (typeof data.post === 'undefined') {
      notFound();
    }

    return (
      <WordPressPostDetailContextWrapper wpApiData={data}>
        <MakeswiftPage locale={locale} path="visual-blog/__template__" />
      </WordPressPostDetailContextWrapper>
    );
  } catch {
    notFound();
  }
}
