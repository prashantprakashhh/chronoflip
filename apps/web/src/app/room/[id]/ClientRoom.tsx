"use client";

import { io, Socket } from "socket.io-client";
import { useEffect, useMemo, useState } from "react";

export default function ClientRoom({ roomId }: { roomId: string }) {
  const [connected, setConnected] = useState(false);
  const [players, setPlayers] = useState<string[]>([]);
  const [turn, setTurn] = useState<string | null>(null);
  const [grid, setGrid] = useState<{ id: string; faceUp: boolean }[]>([]);
  const [msg, setMsg] = useState<string>("");

  const socket: Socket | null = useMemo(() => {
    return io(process.env.NEXT_PUBLIC_WS_URL ?? "http://localhost:4000", {
      transports: ["websocket"],
      autoConnect: false,
    });
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.connect();
    socket.on("connect", () => setConnected(true));
    socket.emit("room:join", { roomId });

    socket.on("room:state", (state) => {
      setPlayers(state.players);
      setTurn(state.turn);
      setGrid(state.grid);
    });

    socket.on("toast", (t: string) => setMsg(t));
    socket.on("disconnect", () => setConnected(false));

    return () => {
      socket.off("connect");
      socket.off("room:state");
      socket.off("toast");
      socket.disconnect();
    };
  }, [socket, roomId]);

  function flip(idx: number) {
    socket?.emit("room:flip", { roomId, idx });
  }

  return (
    <main className="min-h-screen p-6 bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold">CHRONOFLIP — Room {roomId}</h1>
        <p className="text-sm opacity-70">
          {connected ? "Connected" : "Connecting..."}
        </p>
        {msg && <div className="rounded bg-slate-800 p-2">{msg}</div>}

        <div className="flex items-center gap-4">
          <div>Players: {players.join(", ") || "Waiting..."}</div>
          <div>Turn: {turn ?? "—"}</div>
        </div>

        <div className="grid grid-cols-4 gap-2 w-full max-w-md">
          {grid.map((t, i) => (
            <button
              key={`${t.id}-${i}`}
              onClick={() => flip(i)}
              className={`h-20 rounded-lg flex items-center justify-center border border-slate-700
                ${t.faceUp ? "bg-purple-600" : "bg-slate-700 hover:bg-slate-600"}`}
            >
              {t.faceUp ? t.id : "?"}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}