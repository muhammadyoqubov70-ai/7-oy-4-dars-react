import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";

export default function Upload() {
  const { currentUser } = useAuth();
  const { addPost } = usePosts();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!preview) {
      setError("Iltimos, rasm tanlang");
      return;
    }
    addPost({
      title: title || "Untitled",
      author: currentUser.name,
      src: preview,
    });
    navigate("/");
  };

  return (
    <main className="max-w-lg mx-auto px-6 py-16">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Rasm yuklash</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sarlavha</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Masalan: Modern Concrete Facade"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-[#6c5ce7]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Rasm</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            required
            className="w-full text-sm text-gray-700 dark:text-gray-300"
          />
        </div>

        {preview && (
          <img src={preview} alt="Preview" className="w-full rounded-lg object-cover max-h-80" />
        )}

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full py-2 rounded-full bg-[#6c5ce7] text-white font-medium hover:bg-[#5b4bd1] transition-colors"
        >
          Joylash
        </button>
      </form>
    </main>
  );
}
