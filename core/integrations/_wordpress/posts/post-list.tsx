'use client';

import { SectionLayout } from '@/vibes/soul/sections/section-layout';
import { BlogPostList, BlogPostListSkeleton } from '@/vibes/soul/sections/blog-post-list';
import { usePosts } from './use-posts';

type Props = {
  className?: string;
  categoryEntityId?: string;
  count?: number;
  title?: string;
  description?: string;
  emptyStateTitle?: string;
  emptyStateSubtitle?: string;
};

export function PostList({
  className,
  categoryEntityId,
  count = 3,
  title,
  description,
  emptyStateTitle = 'No posts available',
  emptyStateSubtitle = "Looks like that category doesn't have any posts",
}: Props) {
  const { posts, isLoading } = usePosts({ categoryEntityId, count });

  return (
    <SectionLayout className={className}>
      <div className="pt-6">
        {title && (
          <h1 className="mb-3 font-heading text-4xl font-medium leading-none text-foreground @xl:text-5xl @4xl:text-6xl">
            {title}
          </h1>
        )}

        {description != null && description !== '' && (
          <p className="max-w-lg text-lg text-contrast-500">{description}</p>
        )}

        {isLoading ? (
          <BlogPostListSkeleton
            className={`mb-8 mt-8 @4xl:mb-10 @4xl:mt-10`}
            placeholderCount={count}
          />
        ) : (
          <BlogPostList
            className={`mb-8 mt-8 @4xl:mb-10 @4xl:mt-10`}
            emptyStateSubtitle={emptyStateSubtitle}
            emptyStateTitle={emptyStateTitle}
            posts={posts || []}
            placeholderCount={count}
          />
        )}
      </div>
    </SectionLayout>
  );
}
