"use client";

import { useTransition } from "react";
// @ts-ignore
import { addToWatchlist } from "@/lib/actions/watchlist.actions";

export default function TestWatchlistPage() {
  const [isPending, startTransition] = useTransition();

  const handleAdd = () => {
    startTransition(async () => {
      const res = await addToWatchlist(
        "hakimsaarth@gmail.com",  // your real user
        "AAPL",                   // stock symbol
        "Apple Inc."              // company name
      );

      alert(JSON.stringify(res));
      console.log(res);
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Watchlist Test Page
      </h1>

      <button
        onClick={handleAdd}
        disabled={isPending}
        style={{
          backgroundColor: "blue",
          color: "white",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        {isPending ? "Adding..." : "Add AAPL to Watchlist"}
      </button>
    </div>
  );
}
