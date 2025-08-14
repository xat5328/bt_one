// Đã xóa nội dung file cũ. Placeholder cho code mới nếu cần.

// import sqlite3 from 'sqlite3';
// import { open, Database } from 'sqlite';
// import path from 'path';

// let db: Database | null = null;

// const DB_PATH = path.join(process.cwd(), 'src', 'lib', 'seed.db');

// // Score types
// export interface ScoreRow {
//   address: string;
//   points: number;
//   updated_at: string; // ISO string
// }

// // Initialize SQLite database
// export const initDB = async () => {
//   if (db) return db;
//   db = await open({ filename: DB_PATH, driver: sqlite3.Database });
//   await db.exec(`
//     CREATE TABLE IF NOT EXISTS scores (
//       address TEXT PRIMARY KEY,
//       points INTEGER NOT NULL DEFAULT 0,
//       updated_at DATETIME NOT NULL
//     );
//   `);
//   return db;
// };

// // Upsert score for a user
// export const upsertScore = async (address: string, delta: number) => {
//   const db = await initDB();
//   const safeDelta = Math.max(0, Math.round(delta));
//   await db.run(
//     `INSERT INTO scores (address, points, updated_at) VALUES (?, ?, ?)
//      ON CONFLICT(address) DO UPDATE SET points = scores.points + excluded.points, updated_at = excluded.updated_at`,
//     [address, safeDelta, new Date().toISOString()]
//   );
// };

// // Get leaderboard
// export const getLeaderboard = async (limit = 20): Promise<ScoreRow[]> => {
//   const db = await initDB();
//   return db.all<ScoreRow[]>(`SELECT address, points, updated_at FROM scores ORDER BY points DESC LIMIT ?`, [limit]);
// };

// // Reset leaderboard
// export const resetLeaderboard = async () => {
//   const db = await initDB();
//   await db.run('DELETE FROM scores');
//   await db.exec('VACUUM');
// };
import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';

let db: Database | null = null;

const DB_PATH = path.join(process.cwd(), 'src', 'lib', 'seed.db');

// Score types
export interface ScoreRow {
  address: string;
  points: number;
  updated_at: string; // ISO string
}

// Initialize SQLite database
export const initDB = async () => {
  if (db) return db;
  db = await open({ filename: DB_PATH, driver: sqlite3.Database });
  await db.exec(`
    CREATE TABLE IF NOT EXISTS scores (
      address TEXT PRIMARY KEY,
      points INTEGER NOT NULL DEFAULT 0,
      updated_at DATETIME NOT NULL
    );
  `);
  return db;
};

// Upsert score for a user
export const upsertScore = async (address: string, delta: number) => {
  const db = await initDB();
  const safeDelta = Math.max(0, Math.round(delta));
  await db.run(
    `INSERT INTO scores (address, points, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(address) DO UPDATE SET points = scores.points + excluded.points, updated_at = excluded.updated_at`,
    [address, safeDelta, new Date().toISOString()]
  );
};

// Get leaderboard
export const getLeaderboard = async (limit = 20): Promise<ScoreRow[]> => {
  const db = await initDB();
  return db.all<ScoreRow[]>(`SELECT address, points, updated_at FROM scores ORDER BY points DESC LIMIT ?`, [limit]);
};

// Reset leaderboard
export const resetLeaderboard = async () => {
  const db = await initDB();
  await db.run('DELETE FROM scores');
  await db.exec('VACUUM');
};