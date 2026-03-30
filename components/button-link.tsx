import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "xs" | "sm" | "md" | "lg";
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
        "inline-flex items-center justify-center gap-[10px] rounded-full font-medium tracking-normal transition-colors duration-200 focus-visible:outline-none",
        size === "xs" && "h-10 px-4 text-[14px] leading-[1.3]",
        size === "sm" && "h-11 px-5 text-[14px] leading-[1.3]",
        size === "md" && "h-14 px-6 text-[18px] leading-[1.3]",
        size === "lg" && "h-14 px-6 text-[18px] leading-[1.3]",
        variant === "primary" &&
          "bg-[#0044ff] text-white hover:bg-[#003ad9]",
        variant === "secondary" &&
          "bg-[rgba(152,154,162,0.12)] text-foreground hover:bg-[rgba(152,154,162,0.18)]",
        variant === "ghost" &&
          "bg-transparent text-foreground hover:bg-[rgba(31,31,31,0.04)]",
        className,
      )}
    >
      <span>{children}</span>
      {showIcon ? <ArrowRightIcon className="h-5 w-5 shrink-0" /> : null}
    </a>
  );
}
