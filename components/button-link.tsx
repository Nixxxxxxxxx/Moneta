import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  showIcon = false,
}: ButtonLinkProps) {
  const isExternal =
    href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

  return (
    <a
      href={href}
      target={isExternal && href.startsWith("http") ? "_blank" : undefined}
      rel={isExternal && href.startsWith("http") ? "noreferrer" : undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition focus-visible:outline-none",
        size === "sm" && "h-10 px-4 text-sm",
        size === "md" && "h-12 px-5 text-sm sm:text-[15px]",
        size === "lg" && "h-14 px-6 text-[15px] sm:px-7 sm:text-[18px]",
        variant === "primary" && "bg-black text-white hover:bg-black/85",
        variant === "secondary" && "bg-black/7 text-foreground hover:bg-black/11",
        variant === "ghost" && "bg-transparent text-foreground hover:bg-black/4",
        className,
      )}
    >
      <span>{children}</span>
      {showIcon ? <ArrowUpRightIcon className="h-4 w-4 shrink-0" /> : null}
    </a>
  );
}
