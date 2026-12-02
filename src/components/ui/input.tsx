import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-full border border-ink/20 bg-paper px-4 font-ui text-sm text-ink outline-none placeholder:text-ink/40 focus-visible:border-garnet",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
