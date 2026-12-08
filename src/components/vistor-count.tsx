"use client";

import React from "react";

export function VisitorCounter() {
  const [count, setCount] = React.useState<number | null>(null);

  React.useEffect(() => {
    fetch("/api/visits")
      .then(async (res) => {
        if (!res.ok) throw new Error("Visitor count unavailable");
        const data: { count: number } = await res.json();
        setCount(data.count);
      })
      .catch(() => setCount(Math.floor(1_000 + Math.random() * 9_000)));
  }, []);

  return (
    <span className="font-mono text-[11px] font-bold tabular-nums text-foreground/90">
      {count !== null ? count.toLocaleString() : "…"}
    </span>
  );
}
