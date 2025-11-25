"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

type Block = {
    id: string;
    type: "text" | "image";
    content: string;
};

export default function CreatePost() {
    const { user, loading } = useAuth();
    const router = useRouter();

    const [postType, setPostType] = useState<"blog" | "social">("blog");
    const [title, setTitle] = useState("");
    const [blocks, setBlocks] = useState<Block[]>([{ id: "1", type: "text", content: "" }]);
    const [socialUrl, setSocialUrl] = useState("");
    const [socialPlatform, setSocialPlatform] = useState<"facebook" | "youtube">("youtube");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading) return <div className="p-8 text-center font-bold">Loading...</div>;
    if (!user) return null;

    const addBlock = (type: "text" | "image") => {
        setBlocks([...blocks, { id: Date.now().toString(), type, content: "" }]);
    };

    const updateBlock = (id: string, content: string) => {
        setBlocks(blocks.map((b) => (b.id === id ? { ...b, content } : b)));
    };

    const removeBlock = (id: string) => {
        setBlocks(blocks.filter((b) => b.id !== id));
    };

    const generateSlug = (text: string) => {
        return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const slug = generateSlug(title);
            const postData = {
                title,
                slug,
                type: postType,
                createdAt: serverTimestamp(),
                ...(postType === "blog" ? {
                    blocks: blocks.map(({ id, ...rest }) => rest), // Remove ID for storage
                    excerpt: blocks.find(b => b.type === "text")?.content.substring(0, 150) + "..." || "",
                    imageUrl: blocks.find(b => b.type === "image")?.content || "https://placehold.co/600x400/FF5A5F/white?text=Blog",
                } : {
                    url: socialUrl,
                    platform: socialPlatform, // Store platform specifically if needed, or rely on type
                    excerpt: socialPlatform === "youtube" ? "Watch this video on YouTube." : "View this post on Facebook.",
                    imageUrl: socialPlatform === "youtube"
                        ? "https://placehold.co/600x400/FF0000/white?text=YouTube"
                        : "https://placehold.co/600x400/1877F2/white?text=Facebook"
                })
            };

            await addDoc(collection(db, "posts"), postData);
            alert("Post created successfully!");
            router.push("/");
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("Error creating post. Check console.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-black mb-8 uppercase border-b-4 border-black inline-block">Create New Post</h1>

            {/* Type Toggle */}
            <div className="flex gap-4 mb-8">
                <button
                    type="button"
                    onClick={() => setPostType("blog")}
                    className={`px-6 py-3 font-bold border-2 border-black shadow-neo-sm transition-all ${postType === "blog" ? "bg-primary text-white translate-x-[2px] translate-y-[2px] shadow-none" : "bg-white hover:bg-gray-100"
                        }`}
                >
                    Blog Post
                </button>
                <button
                    type="button"
                    onClick={() => setPostType("social")}
                    className={`px-6 py-3 font-bold border-2 border-black shadow-neo-sm transition-all ${postType === "social" ? "bg-secondary text-white translate-x-[2px] translate-y-[2px] shadow-none" : "bg-white hover:bg-gray-100"
                        }`}
                >
                    Social Embed
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white border-neo p-8 shadow-neo-lg">
                <div>
                    <label className="block font-bold mb-2 uppercase">Post Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:ring-4 focus:ring-accent"
                        placeholder="Enter a catchy title..."
                        required
                    />
                </div>

                {postType === "blog" ? (
                    <div className="space-y-4">
                        <label className="block font-bold mb-2 uppercase">Content Blocks</label>
                        {blocks.map((block, index) => (
                            <div key={block.id} className="flex gap-2 items-start group">
                                <div className="flex-grow">
                                    {block.type === "text" ? (
                                        <textarea
                                            value={block.content}
                                            onChange={(e) => updateBlock(block.id, e.target.value)}
                                            className="w-full border-2 border-black p-3 min-h-[100px] focus:outline-none focus:ring-4 focus:ring-accent"
                                            placeholder="Write something amazing..."
                                        />
                                    ) : (
                                        <div className="border-2 border-black p-4 bg-gray-50">
                                            <label className="block text-sm font-bold mb-2">Image URL</label>
                                            <input
                                                type="url"
                                                value={block.content}
                                                onChange={(e) => updateBlock(block.id, e.target.value)}
                                                className="w-full border-2 border-black p-2 mb-2 focus:outline-none focus:ring-4 focus:ring-accent"
                                                placeholder="https://example.com/image.jpg"
                                            />
                                            {block.content && (
                                                <img src={block.content} alt="Preview" className="max-h-40 border-2 border-black object-cover" />
                                            )}
                                        </div>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeBlock(block.id)}
                                    className="bg-red-500 text-white p-2 border-2 border-black font-bold hover:bg-red-600"
                                    title="Remove block"
                                >
                                    X
                                </button>
                            </div>
                        ))}

                        <div className="flex gap-4 pt-4">
                            <button
                                type="button"
                                onClick={() => addBlock("text")}
                                className="bg-accent text-black px-4 py-2 border-2 border-black font-bold hover:bg-yellow-400 shadow-neo-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                            >
                                + Add Text
                            </button>
                            <button
                                type="button"
                                onClick={() => addBlock("image")}
                                className="bg-blue-300 text-black px-4 py-2 border-2 border-black font-bold hover:bg-blue-400 shadow-neo-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                            >
                                + Add Image
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div>
                            <label className="block font-bold mb-2 uppercase">Platform</label>
                            <select
                                value={socialPlatform}
                                onChange={(e) => setSocialPlatform(e.target.value as "facebook" | "youtube")}
                                className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:ring-4 focus:ring-accent bg-white"
                            >
                                <option value="youtube">YouTube</option>
                                <option value="facebook">Facebook</option>
                            </select>
                        </div>
                        <div>
                            <label className="block font-bold mb-2 uppercase">Post/Video URL</label>
                            <input
                                type="url"
                                value={socialUrl}
                                onChange={(e) => setSocialUrl(e.target.value)}
                                className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:ring-4 focus:ring-accent"
                                placeholder={socialPlatform === "youtube" ? "https://youtube.com/watch?v=..." : "https://facebook.com/..."}
                                required
                            />
                        </div>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black text-white py-4 font-black text-xl uppercase border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-all shadow-neo hover:shadow-neo-hover disabled:opacity-50"
                >
                    {isSubmitting ? "Publishing..." : "Publish Post"}
                </button>
            </form>
        </div>
    );
}
