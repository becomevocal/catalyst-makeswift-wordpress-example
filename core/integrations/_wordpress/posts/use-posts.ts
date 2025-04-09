import { useMemo } from 'react';
import useSWR from 'swr';
import { z } from 'zod';

// Define schema for blog post
const BlogPostSchema = z.object({
  id: z.string(),
  author: z.string(),
  content: z.string(),
  date: z.string(),
  image: z.object({
    src: z.string(),
    alt: z.string(),
  }),
  href: z.string(),
  title: z.string(),
});

// Define schema for API response
const PostListSchema = z.object({
  status: z.string(),
  posts: z.array(BlogPostSchema),
});

const fetcher = (url: string) =>
  fetch(url)
    .then((res) => res.json())
    .then(PostListSchema.parse);

interface Props {
  categoryEntityId?: string;
  count?: number;
}

export function usePosts({ categoryEntityId, count = 4 }: Props) {
  const searchParams = new URLSearchParams();
  
  if (count) {
    searchParams.append('count', count.toString());
  }
  
  if (categoryEntityId) {
    searchParams.append('categoryId', categoryEntityId);
  }
  
  const url = `/api/wordpress/posts?${searchParams.toString()}`;
  
  const { data, error, isLoading } = useSWR(url, fetcher);
  
  const posts = useMemo(() => (isLoading ? null : data?.posts), [isLoading, data]);
  
  return { posts, isLoading, error };
}