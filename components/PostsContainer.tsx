'use client';

import { useEffect, useState } from 'react';
import { Post } from '@/lib/types';
import { getCachedPosts, cachePosts } from '@/lib/db/indexeddb';

export default function PostsContainer() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    // Set initial online status
    setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        if (isOnline) {
          // Try to fetch from server
          const response = await fetch('/api/posts');
          if (response.ok) {
            const serverPosts = await response.json();
            setPosts(serverPosts);
            // Cache the posts
            await cachePosts(serverPosts);
          } else {
            throw new Error('Failed to fetch from server');
          }
        } else {
          // Offline: get from IndexedDB
          const cachedPosts = await getCachedPosts();
          setPosts(cachedPosts);
        }
      } catch (error) {
        console.error('Error fetching posts:', error);
        // Fallback to cached posts
        const cachedPosts = await getCachedPosts();
        setPosts(cachedPosts);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [isOnline]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Loading posts...</span>
      </div>
    );
  }

  return (
    <div>
      {/* Online/Offline Status */}
      <div className="mb-6 flex items-center">
        <div className={`online-indicator ${isOnline ? 'online' : 'offline'}`}></div>
        <span className="font-medium">
          {isOnline ? 'Online' : 'Offline'} 
          {!isOnline && ' (showing cached posts)'}
        </span>
      </div>

      {/* Posts List */}
      {posts.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No posts found.</p>
          <a 
            href="/create" 
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Create your first post
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {post.title}
              </h2>
              <p className="text-gray-600 mb-4">{post.content}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  post.published 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {post.published ? 'Published' : 'Draft'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}