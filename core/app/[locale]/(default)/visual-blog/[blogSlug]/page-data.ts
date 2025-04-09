import { cache } from 'react';

import { getPostAndMorePosts } from '~/integrations/_wordpress/api';
import { PostPageProps } from '~/integrations/_wordpress/types';

export const getPostData = cache(
  async (slug: string, isTemplate = false): Promise<PostPageProps> => {
    // If this is being loaded in the Makeswift editor, use the default post result
    const postSlug = isTemplate ? process.env.DEFAULT_POST_SLUG : slug;

    // Fetch the post data
    const postData = await getPostAndMorePosts(postSlug);

    if (!postData) {
      throw new Error('Post not found');
    }

    return {
      data: postData,
    };
  },
);
