import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { posts, toggleLike, toggleDownload, deletePost } = usePosts();

  const post = posts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-4">Post topilmadi.</p>
        <Link to="/" className="text-[#6c5ce7] font-medium">
          Bosh sahifaga qaytish
        </Link>
      </main>
    );
  }

  const { title, author, likes, downloads, src, liked, downloaded } = post;
  const isOwner = currentUser && currentUser.name === author;

  const handleDelete = () => {
    const confirmed = window.confirm("Bu rasmni o\'chirishni xohlaysizmi?");
    if (confirmed) {
      deletePost(post.id);
      navigate("/");
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 flex items-center gap-1"
      >
        ← Orqaga
      </button>

      <div className="grid md:grid-cols-[2fr_1fr] gap-8">
        <img src={src} alt={title} className="w-full rounded-xl object-cover" />

        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-1">{title}</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">{author}</p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleLike(post.id)}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                liked
                  ? "bg-[#6c5ce7] text-white border-[#6c5ce7]"
                  : "border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-gray-400 dark:hover:border-gray-600"
              }`}
            >
              ♥ {likes}
            </button>

            <button
              onClick={() => toggleDownload(post.id)}
              className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-gray-400 dark:hover:border-gray-600"
            >
              ⬇ {downloads}{downloaded ? " ✓" : ""}
            </button>

            {isOwner && (
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-full border border-red-200 dark:border-red-900 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950"
              >
                O\'chirish
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
