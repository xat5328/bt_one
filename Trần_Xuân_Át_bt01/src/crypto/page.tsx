import React, { useEffect, useState } from "react";
import { useAddress } from "@chopinframework/react";

interface CryptoPrice {
  id: string;
  name: string;
  symbol: string;
  price: number;
}

const fetchCryptoPrices = async (): Promise<CryptoPrice[]> => {
  const res = await fetch("/api/crypto-prices");
  if (!res.ok) throw new Error("Failed to fetch crypto prices");
  return res.json();
};

export default function CryptoDashboard() {
  const { address, isLoginError, isLoading, login, logout } = useAddress();
  const [prices, setPrices] = useState<CryptoPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCryptoPrices()
      .then(setPrices)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-start p-8 bg-gray-50">
      <div className="mb-6 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-2 text-blue-700">Crypto Dashboard</h1>
        {address ? (
          <div className="flex flex-col items-center mb-2">
            <span className="text-green-600 text-sm mb-1">Đã đăng nhập: <span className="font-mono">{address}</span></span>
            <button
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-xs text-gray-800"
              onClick={() => logout()}
              disabled={isLoading}
            >Đăng xuất</button>
          </div>
        ) : (
          <button
            className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-xs text-white"
            onClick={() => login()}
            disabled={isLoading}
          >Đăng nhập với Chopin</button>
        )}
        {isLoginError && <span className="text-red-500 text-xs mt-1">Lỗi đăng nhập, vui lòng thử lại!</span>}
      </div>
      <div className="w-full max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">Bảng giá Crypto</h2>
        {loading ? (
          <div>Đang tải dữ liệu...</div>
        ) : error ? (
          <div className="text-red-500">Lỗi: {error}</div>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left border-b p-2">Tên</th>
                <th className="text-left border-b p-2">Ký hiệu</th>
                <th className="text-right border-b p-2">Giá (USD)</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((coin) => (
                <tr key={coin.id}>
                  <td className="p-2">{coin.name}</td>
                  <td className="p-2">{coin.symbol}</td>
                  <td className="p-2 text-right">{coin.price.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}
import React, { useEffect, useState } from "react";

interface CryptoPrice {
  id: string;
  name: string;
  symbol: string;
  price: number;
}

const fetchCryptoPrices = async (): Promise<CryptoPrice[]> => {
  const res = await fetch("/api/crypto-prices");
  if (!res.ok) throw new Error("Failed to fetch crypto prices");
  return res.json();
};

export default function CryptoDashboard() {
  const [prices, setPrices] = useState<CryptoPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCryptoPrices()
      .then(setPrices)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Loading crypto prices...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 24 }}>
      <h1>Crypto Dashboard</h1>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>Name</th>
            <th style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>Symbol</th>
            <th style={{ textAlign: "right", borderBottom: "1px solid #ccc" }}>Price (USD)</th>
          </tr>
        </thead>
        <tbody>
          {prices.map((coin) => (
            <tr key={coin.id}>
              <td>{coin.name}</td>
              <td>{coin.symbol}</td>
              <td style={{ textAlign: "right" }}>{coin.price.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
