import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { slug: true },
  });
 
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  
  const post = await prisma.post.findUnique({
    where: {
      slug,
      published: true,
    },
  });

  if (!post) {
    notFound();
  }

  return (
    <article className="space-y-8">
      <div className="space-y-4">
        <Link 
          href="/blog"
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Blog
        </Link>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{post.title}</h1>
        
        <div className="flex items-center text-gray-500 dark:text-gray-400">
          <time dateTime={post.createdAt.toISOString()}>
            {format(new Date(post.createdAt), 'MMMM d, yyyy')}
          </time>
        </div>
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}

