import PostForm from '@/components/PostForm';
import { createPost } from '../actions';

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">New Post</h1>
      <PostForm action={createPost} />
    </div>
  );
}

