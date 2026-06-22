"use client";

import { useMagnetic } from "@/hooks/use-magnetic";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MagneticButtonProps = ButtonProps & {
  asChild?: boolean;
};

export function MagneticButton({
  children,
  className,
  asChild,
  ...props
}: MagneticButtonProps) {
  const { ref, handleMouseMove, handleMouseLeave } = useMagnetic(0.3);

  return (
    <span
      ref={ref}
      className="inline-block transition-transform duration-200"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Button
        className={cn("transition-transform duration-200", className)}
        asChild={asChild}
        {...props}
      >
        {children}
      </Button>
    </span>
  );
}
