import type { Route } from "./+types/News";
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/Card';
import { LoadingSpinner } from '~/components/ui/LoadingSpinner';
import { ErrorState } from '~/components/ui/ErrorState';
import { EmptyState } from '~/components/ui/EmptyState';
import { api } from '~/lib/api/axios';
import type { Post } from '~/types/Post';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "News - Pharmacist Store" },
    { name: "description", content: "Latest news and updates" },
  ];
}

export default function News() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await api.get<Post[]>('/posts');
        setPosts(data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch news');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} />;
  if (posts.length === 0) return <EmptyState title="No news found" description="Check back later for updates." />;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Latest News</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link key={post.id} to={`/news/${post.slug}`}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              {post.coverImage && (
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                <CardDescription>{new Date(post.createdAt).toLocaleDateString()}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-3">{post.excerpt || post.content}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
