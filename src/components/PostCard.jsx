import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";

export default function PostCard({ post, onToggleLike, onToggleDownload }) {
  const { id, title, author, likes, downloads, src, liked, downloaded } = post;
  const { currentUser } = useAuth();
  const { deletePost } = usePosts();

  const isOwner = currentUser && currentUser.name === author;

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleLike(id);
  };

  const handleDownload = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleDownload(id);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const confirmed = window.confirm("Bu rasmni o\'chirishni xohlaysizmi?");
    if (confirmed) {
      deletePost(id);
    }
  };

  return (
    <Link
      to={`/post/${id}`}
      className="group relative block rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-4"
    >
      <img
        src={src}
        alt={title}
        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {isOwner && (
        <button
          onClick={handleDelete}
          className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
          title="O\'chirish"
        >
          <svg
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      )}

      <button
        onClick={handleLike}
        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <svg
          width="18" height="18" viewBox="0 0 24 24"
          fill={liked ? "#6c5ce7" : "none"}
          stroke={liked ? "#6c5ce7" : "#374151"}
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
      </button>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="text-white text-sm font-medium truncate">{title}</p>
        <p className="text-white/70 text-xs truncate">{author}</p>

        <div className="flex items-center gap-4 mt-2">
          <span className="flex items-center gap-1 text-white/90 text-xs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill={liked ? "#6c5ce7" : "none"} stroke="currentColor" strokeWidth="2">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
            {likes}
          </span>

          <button
            onClick={handleDownload}
            className="flex items-center gap-1 text-white/90 text-xs hover:text-white"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4" />
              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
            </svg>
            {downloads}{downloaded ? " ✓" : ""}
          </button>
        </div>
      </div>
    </Link>
  );
}
