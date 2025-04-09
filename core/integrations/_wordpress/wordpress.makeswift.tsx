import {
  Combobox,
  Number,
  Style,
  TextInput,
} from '@makeswift/runtime/controls';

import {
  BlogPostDebug,
  PostBreadcrumbs,
  PostContent,
  PostFeaturedImage,
  PostTitle,
  PostAuthor,
} from './post-details/post-components';
import { PostList } from './posts/post-list';
import { getAllCategories } from './api';
import { runtime } from '~/lib/makeswift/runtime';

runtime.registerComponent(PostList, {
  type: 'wordpress-posts-feed',
  label: 'WordPress / Posts / Feed',
  props: {
    className: Style({ properties: Style.All }),
    title: TextInput({ label: 'Title', defaultValue: 'Posts' }),
    description: TextInput({ label: 'Description', defaultValue: 'A selection of our latest posts.' }),
    categoryEntityId: Combobox({
      async getOptions() {
        const categories = await getAllCategories();

        return categories.edges.map((category) => ({
          id: category.node.categoryId.toString(),
          label: category.node.name,
          value: category.node.categoryId.toString(),
        }));
      },
      label: 'Category',
    }),
    count: Number({
      label: 'Count',
      defaultValue: 4,
      max: 8,
      min: 1,
      labelOrientation: 'horizontal',
      step: 1,
    }),
  },
});

runtime.registerComponent(PostTitle, {
  type: 'wordpress-post-title',
  label: 'WordPress / Post / Title',
  props: {
    className: Style({ properties: Style.All }),
  },
});

runtime.registerComponent(PostAuthor, {
  type: 'wordpress-post-author',
  label: 'WordPress / Post / Author',
  props: {
    className: Style({ properties: Style.All }),
  },
});

runtime.registerComponent(PostFeaturedImage, {
  type: 'wordpress-post-featured-image',
  label: 'WordPress / Post / Featured Image',
  props: {
    className: Style({ properties: Style.All }),
  },
});

runtime.registerComponent(PostBreadcrumbs, {
  type: 'wordpress-post-breadcrumbs',
  label: 'WordPress / Post / Breadcrumbs',
  props: {
    className: Style({ properties: [Style.Margin, Style.Width] }),
  },
});

runtime.registerComponent(PostContent, {
  type: 'wordpress-post-content',
  label: 'WordPress / Post / Content',
  props: {
    className: Style({ properties: Style.All }),
  },
});

runtime.registerComponent(BlogPostDebug, {
  type: 'wordpress-post-debug',
  label: 'WordPress / Post / Debug',
  props: {
    className: Style({ properties: Style.All }),
  },
});
