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
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              Henüz blog yazısı yok. Yakında eklenecek!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
