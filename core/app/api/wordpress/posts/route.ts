import { NextRequest, NextResponse } from 'next/server';

import { getAllPostsForHome } from '~/integrations/_wordpress/api';
import { WordPressCategory, WordPressPostFragment } from '~/integrations/_wordpress/types';

// Define the structure of the transformed post objects
interface TransformedPost {
  id: string;
  author: string;
  content: string;
  date: string;
  image: {
    src: string;
    alt: string;
  };
  href: string;
  title: string;
}

// Helper function to strip HTML tags
const stripHtmlTags = (html: string): string => {
  return html.replace(/<[^>]*>/g, '') || '';
};

export const GET = async (request: NextRequest) => {
  const searchParams = request.nextUrl.searchParams;
  const count = searchParams.get('count') ? parseInt(searchParams.get('count') || '4', 10) : 20;
  const categoryEntityId = searchParams.get('categoryId');

  try {
    const data = await getAllPostsForHome(false);
    let posts: TransformedPost[] = [];

    if (data?.edges) {
      // Extract post nodes from edges
      let postNodes = data.edges.map(({ node }: { node: WordPressPostFragment }) => node);

      // Filter by category if categoryEntityId is provided
      if (categoryEntityId) {
        postNodes = postNodes.filter((post: WordPressPostFragment) =>
          post.categories.edges.some(
            (category: WordPressCategory) =>
              category.node.categoryId === parseInt(categoryEntityId, 10),
          ),
        );
      }

      // Limit to specified count
      postNodes = postNodes.slice(0, count);

      // Transform WordPress posts to the format expected by BlogPostList
      posts = postNodes.map((post: WordPressPostFragment) => ({
        id: `post-${post.slug}`,
        author: post.author.node.name || 'Unknown Author',
        content: stripHtmlTags(post.excerpt),
        date: post.date || new Date().toISOString(),
        image: {
          src: post.featuredImage.node?.sourceUrl || '',
          alt: post.featuredImage.node?.altText || '',
        },
        href: `/visual-blog/${post.slug}`,
        title: post.title,
      }));
    }

    return NextResponse.json({ status: 'success', posts });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching WordPress posts:', error);

    return NextResponse.json({ status: 'error', error: 'Failed to fetch posts' }, { status: 500 });
  }
};
