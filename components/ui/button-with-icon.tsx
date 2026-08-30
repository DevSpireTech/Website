"use client";

import React from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonWithIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
  iconClassName?: string;
  asChild?: boolean;
}

export const ButtonWithIcon = React.forwardRef<HTMLButtonElement, ButtonWithIconProps>(
  (
    {
      children,
      icon = <ArrowUpRight size={16} />,
      className,
      iconClassName,
      variant = "default",
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <Button
        ref={ref}
        variant={variant}
        disabled={disabled}
        className={cn(
          "relative text-sm font-semibold rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer inline-flex items-center justify-center shrink-0 shadow-lg shadow-primary/20",
          variant === "outline" && "border border-border/80 bg-background hover:bg-accent text-foreground",
          className
        )}
        {...props}
      >
        <span className="relative z-10 transition-all duration-500 inline-flex items-center gap-2">
          {children}
        </span>
        <div
          className={cn(
            "absolute right-1 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45 shrink-0 shadow-sm",
            variant === "outline"
              ? "bg-primary text-primary-foreground"
              : "bg-background text-foreground dark:bg-card dark:text-foreground",
            iconClassName
          )}
        >
          {icon}
        </div>
      </Button>
    );
  }
);

ButtonWithIcon.displayName = "ButtonWithIcon";

export default ButtonWithIcon;
