"use client";

import React, { useEffect } from "react";
import { ErrorMessage } from "@/components/ErrorMessage";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log the error natively
    console.error("Next.js Error Boundary caught:", error);
  }, [error]);

  return (
    <div className="py-20 flex flex-col items-center justify-center">
      <ErrorMessage
        message={error?.message || "Kutilmagan xatolik yuz berdi. Tizim ishini tiklash uchun qayta urinib ko'ring."}
        onRetry={reset}
      />
    </div>
  );
}
