"use client"
import { useParams } from 'next/navigation';
import { blogs } from '../components/data/data';
import DetailBlog from '../components/DetailBlog';

export default function BlogPage() {
    const id = Number(useParams().id);
    const blog = blogs.find(b => b.id === id);

    if (!blog) return <p>Blog not found</p>;

    return <DetailBlog blog={blog} />;
}
