import type { ComponentType } from 'react';
import MyEssentialsForMac from './my-essentials-for-mac.mdx';

export interface PostChange {
  /** ISO date, e.g. 2026-12-03 */
  date: string;
  note: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. 2026-04-17 */
  publishedAt: string;
  /** Newest first. */
  changelog?: PostChange[];
  Content: ComponentType;
}

/** Newest first. */
export const posts: Post[] = [
  {
    slug: 'my-essentials-for-mac',
    title: 'My Essentials for Mac',
    description: 'The settings, apps, and hardware I set up on every Mac.',
    publishedAt: '2026-04-17',
    changelog: [
      {
        date: '2026-12-03',
        note: 'Added Codex, Antigravity, Tailscale, and Rex.',
      },
    ],
    Content: MyEssentialsForMac,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const getUpdatedAt = (post: Post) =>
  post.changelog?.[0]?.date ?? post.publishedAt;

export const formatPostDate = (publishedAt: string) =>
  new Date(publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
