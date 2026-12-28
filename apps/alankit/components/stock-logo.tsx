import type { FeaturedStock } from "@/lib/featured-stocks";

const sizeClasses = {
  xs: "size-7",
  sm: "size-8",
  md: "size-9",
  lg: "size-10",
  detail: "size-20 sm:size-22",
} as const;

export function StockLogo({
  stock,
  size = "md",
  className = "",
}: {
  stock: Pick<FeaturedStock, "logoBg" | "logoLabel">;
  size?: keyof typeof sizeClasses;
  className?: string;
}) {
  const label = stock.logoLabel;
  const textSize =
    size === "detail"
      ? label.length > 2
        ? "text-lg sm:text-xl"
        : "text-2xl"
      : label.length <= 2
        ? "text-xs"
        : label.length <= 4
          ? "text-[9px]"
          : "text-[7px]";

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-extrabold leading-none tracking-tight text-white ${sizeClasses[size]} ${className}`}
      style={{ backgroundColor: stock.logoBg }}
      aria-hidden="true"
    >
      <span className={textSize}>{label}</span>
    </div>
  );
}
