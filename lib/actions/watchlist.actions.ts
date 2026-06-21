'use server';

import { connectToDatabase } from '@/database/mongoose';
import { Watchlist } from '@/database/models/watchlist.model';
import { auth } from "@/lib/better-auth/auth";
import { headers } from "next/headers";

/* ============================================
   GET SYMBOLS
============================================ */
export async function getWatchlistSymbolsByEmail(email: string): Promise<string[]> {
  if (!email) return [];

  try {
    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;
    if (!db) throw new Error("MongoDB connection missing");

    const user = await db.collection('user').findOne(
      { email },
      { projection: { _id: 1, id: 1 } }
    );

    if (!user) return [];

    const userId = user.id || String(user._id);

    const items = await Watchlist.find({ userId }, { symbol: 1 }).lean();
    return items.map(i => i.symbol);
  } catch (err) {
    console.error('getWatchlistSymbolsByEmail error:', err);
    return [];
  }
}

/* ============================================
   ADD TO WATCHLIST
============================================ */
export async function addToWatchlist(
  email: string | undefined,
  symbol: string,
  company: string
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    const userEmail = email || session?.user?.email;

    if (!userEmail) return { error: "User not authenticated" };

    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;
    if (!db) throw new Error("MongoDB connection missing");

    const user = await db.collection("user").findOne(
      { email: userEmail },
      { projection: { _id: 1, id: 1 } }
    );

    if (!user) return { error: "User not found" };

    const userId = user.id || String(user._id);

    const existing = await Watchlist.findOne({ userId, symbol });
    if (existing) return { error: "Already in watchlist" };

    await Watchlist.create({
      userId,
      symbol,
      company,
      addedAt: new Date(),
    });

    return { success: true };
  } catch (err) {
    console.error("addToWatchlist error:", err);
    return { error: "Server error" };
  }
}

/* ============================================
   REMOVE FROM WATCHLIST
============================================ */
export async function removeFromWatchlist(
  email: string | undefined,
  symbol: string
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    const userEmail = email || session?.user?.email;

    if (!userEmail) return { error: "User not authenticated" };

    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;
    if (!db) throw new Error("MongoDB connection missing");

    const user = await db.collection("user").findOne(
      { email: userEmail },
      { projection: { _id: 1, id: 1 } }
    );

    if (!user) return { error: "User not found" };

    const userId = user.id || String(user._id);

    await Watchlist.deleteOne({ userId, symbol });

    return { success: true };
  } catch (err) {
    console.error("removeFromWatchlist error:", err);
    return { error: "Server error" };
  }
}

/* ============================================
   GET FULL WATCHLIST
============================================ */
export async function getFullWatchlist(email: string) {
  if (!email) return [];

  try {
    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;
    if (!db) throw new Error("MongoDB connection missing");

    const user = await db.collection("user").findOne(
      { email },
      { projection: { _id: 1, id: 1 } }
    );

    if (!user) return [];

    const userId = user.id || String(user._id);

    const items = await Watchlist.find({ userId })
      .select("symbol company addedAt")
      .lean();

    return items;
  } catch (err) {
    console.error("getFullWatchlist error:", err);
    return [];
  }
}
