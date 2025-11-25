"use client";

import { useEffect, useState } from "react";
import PostCard from "@/components/PostCard";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";

type Post = {
  id: string;
  title: string;
  excerpt: string;
  type: 'blog' | 'facebook' | 'youtube';
  slug: string;
  imageUrl?: string;
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const fetchedPosts = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Post[];
        setPosts(fetchedPosts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleDeletePost = async (id: string) => {
    try {
      await deleteDoc(doc(db, "posts", id));
      setPosts(posts.filter(post => post.id !== id));
      alert("Post deleted successfully.");
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Failed to delete post.");
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-accent border-neo p-8 md:p-12 shadow-neo-lg">
        <h1 className="text-4xl md:text-6xl font-black mb-4 uppercase leading-none">
          Robotics <br />
          <span className="text-white text-stroke-black">Simplified</span>
        </h1>
        <p className="text-xl font-bold mb-8 max-w-2xl">
          Learn, build, and share your robotics projects.
          Connect with the community and showcase your work.
        </p>
        <div className="flex gap-4">
          <a href="/create" className="bg-black text-white px-8 py-3 font-bold border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-colors shadow-neo-sm">
            Start Posting
          </a>
          <a href="#posts" className="bg-white text-black px-8 py-3 font-bold border-2 border-black hover:bg-black hover:text-white transition-colors shadow-neo-sm">
            Read Blog
          </a>
        </div>
      </section>

      {/* Posts Grid */}
      <section id="posts">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black uppercase border-b-4 border-black inline-block pr-8">Latest Posts</h2>
        </div>

        {loading ? (
          <div className="text-center font-bold text-xl">Loading posts...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.length > 0 ? (
              posts.map((post) => (
                <PostCard
                  key={post.id}
                  {...post}
                  onDelete={user ? handleDeletePost : undefined}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12 border-2 border-dashed border-black">
                <p className="font-bold text-xl">No posts yet. Be the first to create one!</p>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
