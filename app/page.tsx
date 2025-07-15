import PostsContainer from '@/components/PostsContainer';

export default function HomePage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Posts</h1>
        <a
          href="/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Create New Post
        </a>
      </div>
      
      <PostsContainer />
    </div>
  );
}