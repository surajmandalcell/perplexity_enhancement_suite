import { type InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "x:flex x:h-8 x:w-full x:rounded-[10px] x:bg-card x:px-2.5 x:py-1 x:font-sans x:text-[13px] x:shadow-[0_0_0_1px_rgb(0_0_0/0.08)] x:transition-shadow x:file:border-0 x:file:bg-transparent x:file:text-sm x:file:font-medium x:placeholder:text-[var(--dw-text-quaternary)] x:focus-visible:shadow-[0_0_0_1px_var(--dw-blue),0_0_0_3px_rgb(59_130_246/0.18)] x:focus-visible:outline-none x:disabled:cursor-not-allowed x:disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}
