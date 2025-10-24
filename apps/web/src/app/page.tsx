"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Page() {
  const r = useRouter();
  const [room, setRoom] = useState("");

  const create = () => {
    const id = Math.random().toString(36).slice(2, 7);
    r.push(`/room/${id}`);
  };

  const join = () => {
    if (room.trim()) r.push(`/room/${room.trim()}`);
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold">CHRONOFLIP</h1>
        <button className="px-4 py-2 rounded bg-purple-600" onClick={create}>
          Create 1v1 Room
        </button>
        <div className="flex gap-2">
          <input
            className="flex-1 px-3 py-2 rounded bg-slate-800 border border-slate-700"
            placeholder="Enter room id"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
          <button className="px-4 py-2 rounded bg-purple-600" onClick={join}>
            Join
          </button>
        </div>
      </div>
    </main>
  );
}