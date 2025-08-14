"use client";
import React, { useState } from "react";
import Link from "next/link";

interface BlogPost {
  id: string;
  title: string;
  summary: string;
  date: string;
}

// Dữ liệu mẫu, sau này có thể thay bằng API hoặc database
const initialPosts: BlogPost[] = [
  {
    id: "1",
    title: "Chào mừng đến với Blog cá nhân!",
    summary: "Đây là bài viết đầu tiên trên blog của bạn.",
    date: "2025-08-14",
  },
];

export default function BlogHome() {
  const [posts] = useState<BlogPost[]>(initialPosts);
  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 via-blue-500 to-cyan-400 drop-shadow-xl tracking-tight">My Personal Blog</h1>
        <Link href="/blog/new" className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-bold text-lg shadow-lg hover:scale-105 transition-transform">+ Viết bài mới</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-3xl shadow-2xl border-2 border-fuchsia-100 hover:border-fuchsia-300 hover:shadow-fuchsia-200 transition-all p-6 flex flex-col justify-between min-h-[220px]">
            <div>
              <Link href={`/blog/${post.id}`} className="text-2xl font-bold text-fuchsia-700 hover:underline">
                {post.title}
              </Link>
              <div className="text-gray-400 text-xs mb-2 mt-1">{post.date}</div>
              <div className="text-gray-700 mb-3 line-clamp-3">{post.summary}</div>
            </div>
            <Link href={`/blog/${post.id}`} className="mt-auto self-end px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold text-sm shadow hover:scale-105 transition-transform">Đọc tiếp →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
