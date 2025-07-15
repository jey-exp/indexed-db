import PostForm from '@/components/PostForm';

export default function CreatePage() {
    console.log("hrhiugig");
    
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Create New Post</h1>
        <p className="text-gray-600 mt-2">
          Write a new post. It will be saved locally if you're offline.
        </p>
      </div>
      
      <PostForm />
    </div>
  );
}