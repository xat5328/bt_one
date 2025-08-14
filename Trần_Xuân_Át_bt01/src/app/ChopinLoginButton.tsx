"use client";
import { useAddress } from "@chopinframework/react";

export function ChopinLoginButton() {
  const { address, login, logout, isLoading } = useAddress();

  if (isLoading) return <button className="px-4 py-2 rounded-full bg-pink-200 text-fuchsia-700 font-bold">Đang kiểm tra...</button>;
  if (!address)
    return (
      <button
        className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-400 to-fuchsia-400 text-white font-bold shadow hover:scale-105 transition-transform"
        onClick={login}
      >
        Đăng nhập với Chopin
      </button>
    );
  return (
    <button
      className="px-4 py-2 rounded-full bg-white text-fuchsia-500 border-2 border-fuchsia-300 font-bold shadow hover:scale-105 transition-transform"
      onClick={() => logout()}
    >
      Đăng xuất
    </button>
  );
}
