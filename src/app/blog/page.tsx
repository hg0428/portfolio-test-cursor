import prisma from '@/lib/prisma';
import Link from 'next/link';
import { format } from 'date-fns';

export const revalidate = 60; // Revalidate every minute

export default async function BlogPage() {
  const posts = await prisma.post.findMany({
    where: {
      published: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-200 dark:border-gray-800 pb-8">
        <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
        <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
          Thoughts on web development, AI, and the future of tech.
        </p>
      </div>

      <div className="grid gap-8">
        {posts.length === 0 ? (
          <p className="text-gray-500">No posts yet.</p>
        ) : (
          posts.map((post) => (
            <article key={post.id} className="flex flex-col space-y-4">
              <Link href={`/blog/${post.slug}`} className="group">
                <h2 className="text-2xl font-bold tracking-tight group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h2>
              </Link>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {format(new Date(post.createdAt), 'MMMM d, yyyy')}
              </div>
              {post.excerpt && (
                <p className="text-gray-600 dark:text-gray-300 line-clamp-3">
                  {post.excerpt}
                </p>
              )}
              <Link 
                href={`/blog/${post.slug}`}
                className="text-blue-600 hover:text-blue-800 dark:hover:text-blue-400 font-medium inline-flex items-center"
              >
                Read more →
              </Link>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

