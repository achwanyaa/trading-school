"use client";
import { useState } from "react";
import type { Room, User } from "@/lib/lesson/rooms";
import { goHome } from "../auth-form";
import { postJson } from "../post";

export function Pick({ users, now }: { users: User[]; now: Room | null }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pick = (room: Room) => {
    setBusy(true);
    setError("");
    postJson("/api/user", { room }, { limitMs: 10_000, tries: 3 }).then(goHome, (e) => { setError(e.message); setBusy(false); });
  };
  return (
    <>
      <ul className="users">
        {users.map((u) => (
          <li key={u.room}><button disabled={busy} aria-current={u.room === now || undefined} onClick={() => pick(u.room)}><b>{u.name}</b><span>{u.seats.length > 1 ? "Learning together" : "Learning alone, at any time"}</span></button></li>
        ))}
      </ul>
      <p className="err" role="alert">{error}</p>
    </>
  );
}
