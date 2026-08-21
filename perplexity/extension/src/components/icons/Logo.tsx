import type { SVGProps } from "react";

export default function Logo({
  primary = "var(--primary)",
  ...props
}: SVGProps<SVGSVGElement> & { primary?: string }) {
  return (
    <svg
      viewBox="51 51 154 154"
      fill="none"
      strokeWidth={30}
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M74 120L128 66L182 120" stroke="currentColor" />
      <path d="M74 190L128 136L182 190" stroke={primary} />
    </svg>
  );
}
