import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-xl border bg-alabaster px-3.5 py-2 text-sm text-obsidian placeholder:text-slate/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60 disabled:cursor-not-allowed disabled:opacity-50",
          hasError ? "border-red-600 focus-visible:ring-red-500" : "border-sand",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "flex min-h-[120px] w-full rounded-xl border bg-alabaster px-3.5 py-2.5 text-sm text-obsidian placeholder:text-slate/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60 disabled:cursor-not-allowed disabled:opacity-50",
          hasError ? "border-red-600 focus-visible:ring-red-500" : "border-sand",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
