import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function MoroccanPattern(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      {...props}
    >
      <path d="M32 0v64M0 32h64" />
      <path d="M16 0v64M48 0v64M0 16h64M0 48h64" />
      <path d="M16 16h32v32H16z" />
      <path d="M16 16L0 0M48 16l16-16M16 48L0 64M48 48l16 16" />
      <path d="M32 16L16 0M32 16L48 0M16 32L0 16M16 32L0 48M48 32l16-16M48 32l16 16M32 48L16 64M32 48L48 64" />
    </svg>
  );
}
