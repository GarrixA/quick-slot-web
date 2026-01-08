import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function PrimaryButton({
  className,
  children,
  variant = "primary",
  ...props
}: PrimaryButtonProps) {
  const baseStyles =
    "rounded-full text-sm font-semibold px-6 py-3 transition-colors";
  const variants: Record<Variant, string> = {
    primary: "bg-[#2f3061] text-white hover:bg-[#262753]",
    secondary:
      "border border-[#2f3061] text-[#2f3061] hover:bg-[#2f3061] hover:text-white",
  };

  return (
    <button className={clsx(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

