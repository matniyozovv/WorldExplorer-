import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      id="error-message-container"
      className="max-w-md mx-auto my-12 p-6 bg-red-50 dark:bg-red-950/20 border border-red-200/60 dark:border-red-900/40 rounded-2xl text-center space-y-4 shadow-sm"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
        <AlertCircle className="h-6 w-6" />
      </div>

      <div className="space-y-2">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Ulanishda xatolik yuz berdi
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {message || "Xizmatga so'rov yuborishda muammo kelib chiqdi. Internet aloqasini tekshiring."}
        </p>
      </div>

      {onRetry && (
        <button
          id="btn-error-retry"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white text-sm font-medium rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" />
          Qayta urinish
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
