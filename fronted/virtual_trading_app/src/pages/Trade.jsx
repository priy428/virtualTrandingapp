import React, { useEffect, useState } from "react";
import { apiRequest } from "../api";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchUser() {
      try {
        const data = await apiRequest("/users/me", "GET", null, token);
        setUser(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchUser();
  }, [token]);

  if (!user) return <p>Loading...</p>;

   return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p className="mt-2">Welcome, {user.email}</p>
      <p className="mt-1 font-semibold">
        Balance: ${user.balance.toFixed(2)}
      </p>

      <div className="mt-6">
        <h3 className="text-lg font-bold">Recent Trades</h3>
        {user.trades?.length > 0 ? (
          <ul className="mt-2">
            {user.trades.map((t, i) => (
              <li key={i} className="border p-2 mb-2 rounded">
                {t.asset} — {t.type} — {t.amount} units @ ${t.price}
              </li>
            ))}
          </ul>
        ) : (
          <p>No trades yet.</p>
        )}
      </div>
    </div>
  );
}
