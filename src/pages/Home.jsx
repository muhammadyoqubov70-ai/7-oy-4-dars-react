import Masonry from "react-masonry-css";
import PostCard from "../components/PostCard";
import { usePosts } from "../context/PostsContext";

const breakpointCols = {
  default: 4,
  1280: 3,
  768: 2,
  500: 1,
};

export default function Home() {
  const { posts, toggleLike, toggleDownload } = usePosts();

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-1">
        Architecture &amp; Building
      </h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
        {posts.length} photos curated for you
      </p>

      <Masonry
        breakpointCols={breakpointCols}
        className="masonry-grid"
        columnClassName="masonry-grid-column"
      >
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onToggleLike={toggleLike}
            onToggleDownload={toggleDownload}
          />
        ))}
      </Masonry>
    </main>
  );
}
