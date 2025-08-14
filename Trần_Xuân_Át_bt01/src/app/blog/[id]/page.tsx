"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

// Dữ liệu mẫu, thực tế sẽ lấy từ DB hoặc API
const posts = [
  {
    id: "1",
    title: "Chào mừng đến với Blog cá nhân!",
    summary: "Đây là bài viết đầu tiên trên blog của bạn.",
    date: "2025-08-14",
    content: "Đây là nội dung chi tiết của bài viết đầu tiên. Bạn có thể chỉnh sửa, xóa hoặc thêm mới các bài viết khác!",
  },
];

export default function BlogDetail() {
  const params = useParams();
  const router = useRouter();
  const post = posts.find((p) => p.id === params.id);

  if (!post) {
    return <div className="text-center text-red-500 font-semibold mt-10">Không tìm thấy bài viết.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/blog" className="text-blue-500 hover:underline text-sm">← Quay lại danh sách</Link>
      <h1 className="text-3xl font-bold mb-2 text-blue-700 mt-4">{post.title}</h1>
      <div className="text-gray-500 text-xs mb-4">{post.date}</div>
      <div className="text-lg mb-6">{post.content}</div>
      <div className="flex gap-2">
        <button className="px-3 py-1 rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300" onClick={() => alert('Demo: Chức năng sửa bài viết!')}>Sửa</button>
        <button className="px-3 py-1 rounded bg-red-500 text-white font-semibold hover:bg-red-600" onClick={() => { alert('Demo: Chức năng xóa bài viết!'); router.push('/blog'); }}>Xóa</button>
      </div>
    </div>
  );
}
