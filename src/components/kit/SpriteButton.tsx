import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { spriteVars } from "@/lib/kit/catalog";
import { thud } from "@/lib/kit/sound";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  styleId: string;
  large?: boolean;
  pack?: string;
};

export function SpriteButton({ styleId, large, pack, className, children, onPointerDown, ...props }: Props) {
  return (
    <button
      type="button"
      className={cn("rui-sprite", large && "rui-sprite--lg", className)}
      style={spriteVars(styleId, pack) as CSSProperties}
      onPointerDown={(e) => {
        if (!props.disabled) thud();
        onPointerDown?.(e);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
