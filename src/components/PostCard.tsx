import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

interface PostCardProps {
    id: string;
    title: string;
    excerpt: string;
    type: 'blog' | 'facebook' | 'youtube';
    imageUrl?: string;
    slug: string;
    onDelete?: (id: string) => void;
}

export default function PostCard({ id, title, excerpt, type, imageUrl, slug, onDelete }: PostCardProps) {
    const { user } = useAuth();

    const typeColors = {
        blog: 'bg-white',
        facebook: 'bg-blue-100',
        youtube: 'bg-red-100',
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent link navigation if inside a link (though button is outside)
        if (confirm("Are you sure you want to delete this post?")) {
            onDelete?.(id);
        }
    };

    return (
        <div className={`border-neo p-4 shadow-neo hover:shadow-neo-hover hover:translate-x-[3px] hover:translate-y-[3px] transition-all ${typeColors[type]} flex flex-col h-full relative group`}>
            <div className="flex justify-between items-start mb-2">
                <span className="font-bold uppercase text-xs border-2 border-black px-2 py-1 bg-accent">
                    {type}
                </span>
                {user && onDelete && (
                    <button
                        onClick={handleDelete}
                        className="bg-red-500 text-white px-2 py-1 font-bold text-xs border-2 border-black hover:bg-red-600 transition-colors z-10"
                        title="Delete Post"
                    >
                        DELETE
                    </button>
                )}
            </div>

            {imageUrl && (
                <div className="mb-4 border-2 border-black overflow-hidden h-48">
                    <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
                </div>
            )}

            <h3 className="text-xl font-black mb-2 leading-tight">{title}</h3>
            <p className="text-sm mb-4 flex-grow">{excerpt}</p>

            <Link href={`/blog/${slug}`} className="block text-center font-bold border-2 border-black py-2 hover:bg-black hover:text-white transition-colors">
                Read More
            </Link>
        </div>
    );
}
