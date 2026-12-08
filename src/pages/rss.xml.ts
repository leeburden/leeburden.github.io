import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  if (!context.site) {
    throw new Error("Set site in astro.config to the site's public URL.");
  }

  const posts = await getPosts();
  return rss({
    title: "Lee's Blog",
    description: 'A personal blog.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      link: `/posts/${post.id}/`,
      ...(post.data.description ? { description: post.data.description } : {}),
    })),
  });
}
