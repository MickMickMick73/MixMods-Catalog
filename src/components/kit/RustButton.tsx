import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { thud } from "@/lib/kit/sound";

export type RuiVariant =
  | "oxide"
  | "sheet"
  | "rivet"
  | "crate"
  | "stencil"
  | "hazard"
  | "ghost"
  | "chamfer"
  | "tab"
  | "bar"
  | "icon";

export type RuiSize = "sm" | "md" | "lg" | "xl";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: RuiVariant;
  size?: RuiSize;
  selected?: boolean;
  pressed?: boolean;
  icon?: ReactNode;
  block?: boolean;
  quiet?: boolean;
};

export function RustButton({
  variant = "oxide",
  size = "md",
  selected,
  pressed,
  icon,
  block,
  quiet,
  className,
  children,
  onPointerDown,
  ...props
}: Props) {
  return (
    <button
      type="button"
      aria-pressed={pressed || selected || undefined}
      className={cn(
        "rui-btn",
        `rui-btn--${variant}`,
        size !== "md" && `rui-btn--${size}`,
        block && "rui-btn--block",
        selected && "is-selected",
        pressed && "is-pressed",
        className,
      )}
      onPointerDown={(e) => {
        if (!props.disabled && !quiet) thud();
        onPointerDown?.(e);
      }}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
