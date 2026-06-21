"use client";

import { useTransition } from "react";
import { removeFromWatchlist } from "@/lib/actions/watchlist.actions";
import { useRouter } from "next/navigation";

export default function RemoveButton({ symbol }: { symbol: string }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleRemove = () => {
    startTransition(async () => {
      const res = await removeFromWatchlist(undefined, symbol);
      if (res?.success) router.refresh();
    });
  };

  return (
    <button
      onClick={handleRemove}
      disabled={isPending}
      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm"
    >
      {isPending ? "Removing..." : "Remove"}
    </button>
  );
}
