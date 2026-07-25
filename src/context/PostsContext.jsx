import { createContext, useContext, useState, useEffect } from "react";
import { posts as initialPosts } from "../data/posts";

const PostsContext = createContext(null);
const POSTS_KEY = "structura_posts";

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(() => {
    try {
      const stored = localStorage.getItem(POSTS_KEY);
      return stored ? JSON.parse(stored) : initialPosts;
    } catch {
      return initialPosts;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    } catch {
      console.warn("localStorage to\'lib qolgan bo\'lishi mumkin");
    }
  }, [posts]);

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const toggleDownload = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              downloaded: !post.downloaded,
              downloads: post.downloaded ? post.downloads - 1 : post.downloads + 1,
            }
          : post
      )
    );
  };

  const addPost = ({ title, author, src }) => {
    setPosts((prev) => [
      {
        id: Date.now(),
        title,
        author,
        likes: 0,
        downloads: 0,
        src,
        liked: false,
        downloaded: false,
      },
      ...prev,
    ]);
  };

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  return (
    <PostsContext.Provider
      value={{ posts, toggleLike, toggleDownload, addPost, deletePost }}
    >
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts faqat PostsProvider ichida ishlaydi");
  return ctx;
}
