'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string;
  const content = formData.get('content') as string;
  const excerpt = formData.get('excerpt') as string;
  const published = formData.get('published') === 'on';

  await prisma.post.create({
    data: {
      title,
      slug,
      content,
      excerpt,
      published,
    },
  });

  revalidatePath('/blog');
  revalidatePath('/admin');
  redirect('/admin');
}

export async function updatePost(id: string, formData: FormData) {
  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string;
  const content = formData.get('content') as string;
  const excerpt = formData.get('excerpt') as string;
  const published = formData.get('published') === 'on';

  await prisma.post.update({
    where: { id },
    data: {
      title,
      slug,
      content,
      excerpt,
      published,
    },
  });

  revalidatePath('/blog');
  revalidatePath('/admin');
  revalidatePath(`/blog/${slug}`);
  redirect('/admin');
}

export async function deletePost(id: string) {
  await prisma.post.delete({
    where: { id },
  });

  revalidatePath('/blog');
  revalidatePath('/admin');
}

