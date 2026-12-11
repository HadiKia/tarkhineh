import type { ReactNode } from "react";
import Link from "next/link";
import { Home2, Refresh2, Warning2 } from "iconsax-reactjs";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
  homeHref?: string | null;
  homeLabel?: string;
  secondaryAction?: ReactNode;
  className?: string;
};

export default function ErrorState({
  title = "مشکلی پیش آمده است",
  description = "در دریافت اطلاعات مشکلی رخ داد. لطفاً دوباره تلاش کنید.",
  onRetry,
  homeHref = "/",
  homeLabel = "بازگشت به خانه",
  secondaryAction,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex min-h-56 flex-col items-center justify-center gap-4 px-4 py-10 text-center",
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-error-extraLight text-error">
        <Warning2 className="size-6" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <h2 className="text-sm font-medium text-gray-8 lg:text-base">
          {title}
        </h2>
        <p className="max-w-md text-xs text-gray-7 lg:text-sm">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {onRetry && (
          <Button type="button" variant="default" onClick={onRetry}>
            <Refresh2 className="size-4" />
            تلاش مجدد
          </Button>
        )}
        {homeHref && (
          <Button
            type="button"
            variant={onRetry ? "outline" : "default"}
            asChild
          >
            <Link href={homeHref}>
              <Home2 className="size-4" aria-hidden="true" />
              {homeLabel}
            </Link>
          </Button>
        )}
        {secondaryAction}
      </div>
    </div>
  );
}
