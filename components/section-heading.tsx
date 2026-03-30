import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "mx-auto max-w-[46rem] text-center",
      )}
    >
      <h2 className="text-[32px] leading-[1.05] font-medium tracking-[-0.04em] text-foreground sm:text-[40px]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-[40rem] text-base leading-7 text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
