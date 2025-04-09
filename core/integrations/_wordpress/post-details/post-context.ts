"use client"

import { createContext, useContext } from 'react';

import { WordPressPostQueryResponse, DEFAULT_POST_QUERY_RESPONSE } from '..';

export const PostContext = createContext<WordPressPostQueryResponse>(DEFAULT_POST_QUERY_RESPONSE);

export function usePostFromPath() {
  const post = useContext(PostContext);

  return post;
}
