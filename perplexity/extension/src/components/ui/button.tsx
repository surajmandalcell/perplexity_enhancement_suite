import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { type ButtonHTMLAttributes } from "react";

const buttonVariants = cva(
  "x:inline-flex x:items-center x:justify-center x:gap-1.5 x:rounded-[10px] x:font-sans x:text-[13px] x:font-medium x:whitespace-nowrap x:transition-[background-color,box-shadow,color,scale] x:duration-150 x:ease-out x:focus-visible:ring-2 x:focus-visible:ring-ring/60 x:focus-visible:outline-none x:active:scale-[0.97] x:disabled:pointer-events-none x:disabled:opacity-40",
  {
    variants: {
      variant: {
        // Darwin's secondary: an elevated surface held by a hairline ring
        // drawn as a shadow, never a border, so it stays out of layout.
        default:
          "x:bg-card x:text-foreground x:shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_1px_2px_rgb(0_0_0/0.06)] x:hover:bg-[color-mix(in_oklab,var(--dw-bg-elevated)_92%,black)]",
        caution:
          "x:bg-caution x:text-caution-foreground x:shadow-[0_1px_2px_rgb(0_0_0/0.1)] x:hover:bg-caution/90",
        outline:
          "x:bg-transparent x:text-foreground x:shadow-[0_0_0_1px_rgb(0_0_0/0.12)] x:hover:bg-[rgb(0_0_0/0.03)]",
        primary:
          "x:bg-primary x:text-white x:shadow-[0_1px_2px_rgb(0_0_0/0.1)] x:hover:bg-primary/90",
        secondary:
          "x:bg-secondary x:text-secondary-foreground x:shadow-[0_0_0_1px_rgb(0_0_0/0.08)] x:hover:bg-[color-mix(in_oklab,var(--dw-bg-elevated)_92%,black)]",
        ghost:
          "x:text-muted-foreground x:hover:bg-[rgb(0_0_0/0.05)] x:hover:text-foreground",
        ghostNoOutline:
          "x:rounded-none x:text-muted-foreground x:hover:text-foreground",
        link: "x:text-primary x:underline-offset-4 x:hover:underline",
      },
      size: {
        default: "x:h-8 x:px-3.5",
        xs: "x:h-7 x:rounded-lg x:px-2.5 x:text-[12px]",
        sm: "x:h-[30px] x:px-3 x:text-[12.5px]",
        lg: "x:h-9 x:px-5 x:text-sm",
        icon: "x:h-8 x:w-8",
        iconSm: "x:h-7 x:w-7 x:rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
