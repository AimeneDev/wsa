import Image from "next/image";
import { COMPANY } from "@/lib/constants";

type Props = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZES = {
  sm: 40,
  md: 72,
  lg: 220,
} as const;

export function BrandLogo({ size = "md", className = "" }: Props) {
  const px = SIZES[size];
  return (
    <Image
      src={COMPANY.logo}
      alt={`${COMPANY.acronym} — ${COMPANY.name}`}
      width={px}
      height={px}
      className={`brand-logo brand-logo--${size} ${className}`.trim()}
      priority={size !== "sm"}
    />
  );
}
