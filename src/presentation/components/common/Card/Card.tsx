// src/presentation/components/common/Card/Card.tsx
import React from "react";
import { cn } from "../../../../shared/utils/helpers/className";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outlined" | "elevated";
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", padding = "md", ...props }, ref) => {
    const baseClasses = "rounded-lg";

    const variantClasses = {
      default: "bg-white",
      outlined: "bg-white border border-gray-200",
      elevated: "bg-white shadow-md",
    };

    const paddingClasses = {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          paddingClasses[padding],
          className,
        )}
        {...props}
      />
    );
  },
);

Card.displayName = "Card";
