import { auth } from "@/lib/better-auth/auth";
import { headers } from "next/headers";
import { getFullWatchlist, removeFromWatchlist } from "@/lib/actions/watchlist.actions";
import RemoveButton from "@/components/WatchlistRemoveButton";

export default async function WatchlistPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  const email = session?.user?.email;

  if (!email) {
    return <div className="p-10 text-center text-xl">Not logged in.</div>;
  }

  const items = await getFullWatchlist(email);

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-semibold mb-6">Your Watchlist</h1>

      {items.length === 0 ? (
        <p className="text-gray-400 text-lg">Your watchlist is empty.</p>
      ) : (
        <div className="overflow-x-auto border border-gray-700 rounded-lg">
          <table className="w-full table-auto text-left">
            <thead className="bg-gray-800 text-gray-300">
              <tr>
                <th className="p-3">Symbol</th>
                <th className="p-3">Company</th>
                <th className="p-3">Added At</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item: any) => (
                <tr key={item.symbol} className="border-t border-gray-700">
                  <td className="p-3 font-semibold">{item.symbol}</td>
                  <td className="p-3">{item.company}</td>
                  <td className="p-3">
                    {new Date(item.addedAt).toLocaleString()}
                  </td>
                  <td className="p-3 text-right">
                    <RemoveButton symbol={item.symbol} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
