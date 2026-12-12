
import Link from "next/link";

import EmptyState from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <div className="flex flex-1 items-center justify-center px-4 py-12">
    <EmptyState
      title="صفحه مورد نظر پیدا نشد"
      className="w-full max-w-2xl border-none"
      action={
        <Button variant="default" asChild className="w-44">
          <Link href="/">بازگشت به خانه</Link>
        </Button>
      }
    />
  </div>
);

export default NotFound;
