import { WordPressPostFragment, WordPressPostQueryResponse } from './types';

export const DEFAULT_POST: WordPressPostFragment = {
  postId: 20,
  status: 'publish',
  title: 'Sample Post Title',
  excerpt: '<p>Post content goes here.</p>',
  slug: 'sample-post-slug',
  date: '2025-04-08T13:39:59',
  featuredImage: {
    node: {
      altText: 'Image alt text',
      sourceUrl:
        'https://placehold.co/600/png',
    },
  },
  author: {
    node: {
      name: 'Sample Author',
      firstName: 'Sample',
      lastName: 'Author',
      avatar: {
        url: 'https://placehold.co/96/png',
      },
    },
  },
  categories: {
    edges: [
      {
        node: {
          categoryId: 10,
          name: 'Category 1',
        },
      },
      {
        node: {
          categoryId: 11,
          name: 'Category 2',
        },
      },
    ],
  },
  tags: {
    edges: [
      {
        node: {
          tagId: 123,
          name: 'tag 1',
        },
      },
      {
        node: {
          tagId: 124,
          name: 'tag 2',
        },
      },
    ],
  },
  content: '<p>Post content goes here.</p>',
};

export const DEFAULT_POST_QUERY_RESPONSE: WordPressPostQueryResponse = {
  post: DEFAULT_POST,
  posts: {
    edges: [
      { node: { ...DEFAULT_POST, postId: 1161 } },
      { node: { ...DEFAULT_POST, postId: 1162 } },
      { node: { ...DEFAULT_POST, postId: 1163 } },
      { node: { ...DEFAULT_POST, postId: 1164 } },
      { node: { ...DEFAULT_POST, postId: 1165 } },
      { node: { ...DEFAULT_POST, postId: 1166 } },
      { node: { ...DEFAULT_POST, postId: 1167 } },
      { node: { ...DEFAULT_POST, postId: 1168 } },
      { node: { ...DEFAULT_POST, postId: 1169 } },
    ],
  },
};
