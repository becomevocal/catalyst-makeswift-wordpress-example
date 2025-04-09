import Link from 'next/link';
import Image from 'next/image';

import { usePostFromPath } from './post-context';

type PostTitleProps = {
  className?: string;
};

export function PostTitle({ className }: PostTitleProps) {
  const data = usePostFromPath();

  return (
    <h1
      className={`${className} mb-4 mt-8 font-heading text-4xl font-medium leading-none @xl:text-5xl @4xl:text-6xl`}
    >
      {data.post.title}
    </h1>
  );
}

type PostAuthorProps = {
  className?: string;
};

export function PostAuthor({ className }: PostAuthorProps) {
  const data = usePostFromPath();

  return (
    <span
      className={`${className} mb-4 mt-8 text-xl font-medium leading-none @xl:text-2xl @4xl:text-3xl`}
    >
      {data.post.author.node.name}
    </span>
  );
}

type PostFeaturedImageProps = {
  className?: string;
  imgClassName?: string;
};

export function PostFeaturedImage({ className }: PostFeaturedImageProps) {
  const data = usePostFromPath();
  const image = data?.post?.featuredImage?.node;
  if (image?.sourceUrl != null && image?.sourceUrl !== '') {
    return (
      <Image
        alt={image.altText}
        className={`${className} mb-8 aspect-video w-full rounded-2xl bg-contrast-100 object-cover @2xl:mb-12 @4xl:mb-16`}
        height={780}
        src={image.sourceUrl}
        width={1280}
      />
    );
  }

  return null;
}

type PostBreadcrumbProps = {
  className?: string;
};

export function PostBreadcrumbs({ className }: PostBreadcrumbProps) {
  const data = usePostFromPath();

  return (
    <div
      className={`${className} flex gap-x-1.5 space-x-1 bg-[#FEF6F1] px-5 py-4 text-sm font-light`}
    >
      <Link className="text-black/60" href={'/'}>
        Home
      </Link>
      <div className="text-black/60">/</div>
      <span>{data.post.title}</span>
    </div>
  );
}

type PostContentProps = {
  className?: string;
};

export function PostContent({ className }: PostContentProps) {
  const data = usePostFromPath();

  return (
    <article
      className="${className} prose mx-auto w-full max-w-4xl space-y-4 [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:font-normal [&_h2]:leading-none [&_h2]:@xl:text-4xl [&_img]:mx-auto [&_img]:max-h-[600px] [&_img]:w-fit [&_img]:rounded-2xl [&_img]:object-cover"
      dangerouslySetInnerHTML={{ __html: data.post.content }}
    />
  );
}

type BlogPostDebugProps = {
  className?: string;
};

export function BlogPostDebug({ className }: BlogPostDebugProps) {
  const data = usePostFromPath();

  return (
    <div>
      <h4 className="mb-4 mt-8 font-heading text-2xl font-medium leading-none">
        WordPress Post Data
      </h4>
      <textarea
        className="mb-4 w-full border p-2"
        rows={10}
        cols={100}
        defaultValue={JSON.stringify(data, null, 2)}
      />
    </div>
  );
}
