
import type { Metadata } from "next";
import { Dancing_Script } from "next/font/google";
import "./globals.css";
import { ChopinLoginButton } from "./ChopinLoginButton";


const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: ["400", "700"],
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
  <body className={`${dancingScript.variable} font-sans bg-pink-50 min-h-screen`}>
        <div className="flex min-h-screen">
          {/* Sidebar nữ tính */}
          <aside className="w-20 min-h-screen bg-pink-200 flex flex-col items-center py-8 shadow-2xl z-10">
            {/* Avatar nổi ở trên cùng */}
            <div className="mb-4">
              <div className="w-14 h-14 rounded-full bg-fuchsia-400 flex items-center justify-center text-white font-extrabold text-2xl border-4 border-white shadow-xl">N</div>
            </div>
            {/* Nút login/logout Chopin */}
            <div className="mb-8">
              <ChopinLoginButton />
            </div>
            {/* Icon app lớn, dọc */}
            <div className="mb-8 flex flex-col items-center">
              <div className="bg-fuchsia-400 p-2 rounded-full shadow-lg mb-2">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7v7c0 5 4 8 10 8s10-3 10-8V7l-10-5Z" fill="#fff"/></svg>
              </div>
              <span className="text-xs font-bold text-fuchsia-700 drop-shadow-lg rotate-90 whitespace-nowrap mt-2" style={{fontFamily: 'var(--font-dancing-script)'}}>Blog cá nhân</span>
            </div>
            {/* Menu dạng icon */}
            <nav className="flex flex-col gap-6 mt-4 items-center">
              <a href="/blog" title="Trang Blog" className="group flex flex-col items-center">
                <span className="bg-fuchsia-400 p-3 rounded-full shadow-md group-hover:scale-110 transition-transform">
                  <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
                </span>
                <span className="text-[10px] text-fuchsia-700 mt-1" style={{fontFamily: 'var(--font-dancing-script)'}}>Blog</span>
              </a>
            </nav>
          </aside>
          {/* Main content nổi bật, bo góc lớn */}
          <main className="flex-1 flex justify-center items-start py-12 px-4 bg-pink-50 min-h-screen">
            <div className="w-full max-w-4xl rounded-3xl bg-white/40 shadow-2xl p-10 min-h-[80vh] mt-4" style={{fontFamily: 'var(--font-dancing-script)'}}>
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
