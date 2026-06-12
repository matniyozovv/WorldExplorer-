import React from "react";
import Link from "next/link";
import { Compass, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div
      id="not-found-container"
      className="flex flex-col items-center justify-center text-center py-20 px-4 space-y-6 max-w-md mx-auto h-[60vh]"
    >
      <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 dark:bg-zinc-900 border border-blue-100 dark:border-zinc-800 text-blue-600 dark:text-indigo-400 shadow-md">
        <HelpCircle className="h-10 w-10 animate-bounce" />
        <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500" />
        </span>
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
          404 - Sahifa Topilmadi
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-455">
          {"Siz qidirayotgan sahifa o'chirilgan, nomi o'zgartirilgan yoki vaqtincha foydalanish imkoniyati yo'q bo'lishi mumkin."}
        </p>
      </div>

      <div className="pt-2">
        <Link
          id="btn-notfound-home"
          href="/"
          className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-medium text-sm rounded-xl transition-all shadow-md hover:shadow-lg active:scale-98"
        >
          <Compass className="h-4 w-4" />
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
