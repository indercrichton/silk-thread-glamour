import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-ink/15 bg-white/50 px-2.5 py-1 font-ui text-[11px] tracking-[0.14em] text-ink/80 uppercase",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
