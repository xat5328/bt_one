"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAddress } from "@chopinframework/react";

export default function NewBlogPost() {
  const { address } = useAddress();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !content.trim()) {
      setError("Vui lòng nhập đầy đủ thông tin.");
      return;
    }
    // Ở đây chỉ demo, thực tế sẽ lưu vào DB hoặc API
    alert("Bài viết đã được tạo (demo, chưa lưu thực tế)");
    router.push("/blog");
  }

  if (!address) {
    return <div className="text-center text-red-500 font-semibold mt-10">Bạn cần đăng nhập để viết bài mới.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="bg-white rounded-3xl shadow-2xl border-2 border-cyan-100 p-8">
        <h1 className="text-3xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 via-blue-500 to-cyan-400 drop-shadow-xl">Viết bài mới</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold mb-1">Tiêu đề</label>
            <input className="w-full border-2 border-cyan-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-fuchsia-400 text-lg" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="block font-semibold mb-1">Mô tả ngắn</label>
            <input className="w-full border-2 border-cyan-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-fuchsia-400 text-lg" value={summary} onChange={e => setSummary(e.target.value)} />
          </div>
          <div>
            <label className="block font-semibold mb-1">Nội dung</label>
            <textarea className="w-full border-2 border-cyan-200 rounded-2xl px-4 py-3 min-h-[140px] focus:outline-none focus:border-fuchsia-400 text-base" value={content} onChange={e => setContent(e.target.value)} />
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button type="submit" className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-bold text-lg shadow-lg hover:scale-105 transition-transform">Đăng bài</button>
        </form>
      </div>
    </div>
  );
}
