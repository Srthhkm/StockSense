"use client";

import { useState, useTransition } from "react";
import { addToWatchlist, removeFromWatchlist } from "@/lib/actions/watchlist.actions";
import { useRouter } from "next/navigation";

interface WatchlistButtonProps {
  symbol: string;
  company: string;
  isInWatchlist: boolean;
}

export default function WatchlistButton({
  symbol,
  company,
  isInWatchlist,
}: WatchlistButtonProps) {
  const [added, setAdded] = useState(isInWatchlist);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleClick = () => {
    startTransition(async () => {
      if (!added) {
        // ADD STOCK
        const res = await addToWatchlist(undefined, symbol, company);
        if (res?.success) setAdded(true);
      } else {
        // REMOVE STOCK
        const res = await removeFromWatchlist(undefined, symbol);
        if (res?.success) setAdded(false);
      }

      router.refresh(); // refresh StockDetails + Watchlist pages
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className={`watchlist-btn ${added ? "watchlist-remove" : ""}`}
    >
      {isPending
        ? "Processing..."
        : added
        ? "Remove from Watchlist"
        : "Add to Watchlist"}
    </button>
  );
}
