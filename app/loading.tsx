import React from "react";
import { Loading } from "@/components/Loading";

export default function GlobalLoading() {
  return (
    <div className="space-y-10 py-6">
      {/* Skeleton header */}
      <div className="max-w-md mx-auto space-y-3 text-center animate-pulse">
        <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded mx-auto w-1/3" />
        <div className="h-10 bg-zinc-200 dark:bg-zinc-800 rounded mx-auto w-3/4" />
        <div className="h-4 bg-zinc-150 dark:bg-zinc-800 rounded mx-auto w-2/3" />
      </div>

      {/* Grid structure loading state */}
      <Loading />
    </div>
  );
}
