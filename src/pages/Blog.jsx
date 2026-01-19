import { blogPosts } from '../data/content';
import BlogCard from '../components/BlogCard';

const Blog = () => {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title">Blog</h1>
          <p className="section-subtitle mx-auto">
            Yazılım, teknoloji ve güncel konular hakkındaki düşüncelerim
          </p>
        </div>

        {/* Blog Posts */}
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {blogPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Henüz yazı yok
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Yapay zeka, veri bilimi ve teknoloji üzerine yazılar yakında burada olacak.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
