'use client';

import { ReactNode } from 'react';
import { PostContext } from '~/integrations/_wordpress/post-details/post-context';
import { WordPressPostQueryResponse } from '~/integrations/_wordpress/types';

export default function WordPressPostDetailContextWrapper({
  children,
  wpApiData,
}: {
  children: ReactNode;
  wpApiData: WordPressPostQueryResponse;
}) {
  return <PostContext.Provider value={wpApiData}>{children}</PostContext.Provider>;
}
