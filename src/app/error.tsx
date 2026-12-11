"use client";

import { useEffect } from "react";

import ErrorState from "@/components/common/ErrorState";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center justify-center">
      <ErrorState
        title="خطایی در نمایش این صفحه رخ داد"
        description="لطفاً دوباره تلاش کنید یا به صفحه اصلی بازگردید."
        onRetry={reset}
        className="min-h-[50dvh]"
      />
    </main>
  );
}
