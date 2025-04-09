export interface WordPressPostQueryResponse {
  post: WordPressPostFragment;
  posts: {
    edges: {
      node: WordPressPostFragment;
    }[];
  };
}

export interface WordPressPostFragment {
  postId: number;
  status: string;
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  featuredImage: WordPressImage;
  author: WordPressAuthor;
  categories: WordPressCategories;
  tags: WordPressTags;
  content: string;
}

export interface WordPressPostSlugOnlyFragment {
  slug: string;
}

interface WordPressAuthor {
  node: {
    name: string;
    firstName: string;
    lastName: string;
    avatar: WordPressAvatar;
  };
}

interface WordPressAvatar {
  url: string;
}
interface WordPressImage {
  node?: {
    altText: string;
    sourceUrl: string;
  };
}

export interface WordPressCategories {
  edges: WordPressCategory[];
}

export interface WordPressCategory {
  node: {
    categoryId: number;
    name: string;
  };
}

interface WordPressTags {
  edges: WordPressTag[];
}

interface WordPressTag {
  node: {
    tagId: number;
    name: string;
  };
}

export type PostPageProps = {
  data: WordPressPostQueryResponse
}
