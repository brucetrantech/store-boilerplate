import type { Route } from "./+types/NewsDetail";
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Calendar, User } from 'lucide-react';
import { LoadingSpinner } from '~/components/ui/LoadingSpinner';
import { ErrorState } from '~/components/ui/ErrorState';
import { api } from '~/lib/api/axios';
import type { Post } from '~/types/Post';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "News Article - Pharmacist Store" },
    { name: "description", content: "Read the full article" },
  ];
}

export default function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await api.get<Post>(`/posts/slug/${slug}`);
        setPost(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} />;
  if (!post) return <ErrorState message="Post not found" />;

  return (
    <article className="max-w-4xl mx-auto space-y-6">
      {post.coverImage && (
        <div className="aspect-video overflow-hidden rounded-lg">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{post.title}</h1>
        
        <div className="flex items-center gap-6 text-muted-foreground">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>{post.author.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-lg leading-relaxed whitespace-pre-wrap">{post.content}</p>
      </div>
    </article>
  );
}
