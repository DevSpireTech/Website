'use client';

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Define rich gradients matching the design in image 2
const cardVariants = cva(
  "relative flex flex-col justify-between h-full w-full overflow-hidden rounded-3xl p-8 border transition-all duration-300 hover:shadow-2xl",
  {
    variants: {
      gradient: {
        orange:
          "bg-gradient-to-br from-[#fbf4e6] via-[#f7e8ce] to-[#edd3ab] border-[#e8ce9e]/60 dark:from-[#352512] dark:via-[#281b0a] dark:to-[#1a1104] dark:border-[#52381a]/50 text-foreground",
        gray:
          "bg-gradient-to-br from-[#f1f4f8] via-[#e2e7ee] to-[#d0d7e2] border-[#ccd5e2]/70 dark:from-[#1e242c] dark:via-[#161b22] dark:to-[#0f1217] dark:border-[#2f3947]/50 text-foreground",
        purple:
          "bg-gradient-to-br from-[#f7f3fd] via-[#ece2fc] to-[#ded0f7] border-[#d4c1f5]/70 dark:from-[#2a1b3d] dark:via-[#1e122e] dark:to-[#140b20] dark:border-[#462b66]/50 text-foreground",
        green:
          "bg-gradient-to-br from-[#edfbf5] via-[#dbf6eb] to-[#c5edd9] border-[#b0e4cb]/70 dark:from-[#112d22] dark:via-[#0c2018] dark:to-[#06140f] dark:border-[#1d4d3a]/50 text-foreground",
      },
    },
    defaultVariants: {
      gradient: "gray",
    },
  }
);

export interface GradientCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  badgeText: string;
  badgeColor: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  imageUrl?: string;
  element?: React.ReactNode;
}

const GradientCard = React.forwardRef<HTMLDivElement, GradientCardProps>(
  (
    {
      className,
      gradient,
      badgeText,
      badgeColor,
      title,
      description,
      ctaText,
      ctaHref,
      imageUrl,
      element,
      ...props
    },
    ref
  ) => {
    const cardAnimation = {
      rest: { scale: 1, y: 0 },
      hover: { scale: 1.025, y: -5 },
    };

    const graphicAnimation = {
      rest: { scale: 1, rotate: 0, y: 0 },
      hover: { scale: 1.08, rotate: 4, y: -4 },
    };

    return (
      <motion.div
        variants={cardAnimation}
        initial="rest"
        whileHover="hover"
        animate="rest"
        className="h-full"
        ref={ref}
      >
        <div className={cn(cardVariants({ gradient }), className)} {...props}>
          {/* 3D Graphic Element in bottom right */}
          <motion.div
            variants={graphicAnimation}
            transition={{ type: "spring", stiffness: 350, damping: 20 }}
            className="absolute -right-4 -bottom-4 w-44 h-44 sm:w-52 sm:h-52 pointer-events-none select-none flex items-center justify-center"
          >
            {element ? (
              element
            ) : imageUrl ? (
              <img
                src={imageUrl}
                alt={`${title} graphic`}
                className="w-full h-full object-contain drop-shadow-xl"
              />
            ) : null}
          </motion.div>

          {/* Card Content */}
          <div className="z-10 flex flex-col h-full justify-between relative">
            <div>
              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-black/10 dark:bg-white/10 px-3.5 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur-md w-fit shadow-xs">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: badgeColor }}
                />
                {badgeText}
              </div>

              {/* Title & Description */}
              <div className="max-w-[70%] sm:max-w-[75%]">
                <h3 className="text-2xl font-bold tracking-tight text-foreground mb-3">
                  {title}
                </h3>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>

            {/* Call to Action Link */}
            <a
              href={ctaHref}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:opacity-80 transition-opacity w-fit"
            >
              {ctaText}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </div>
        </div>
      </motion.div>
    );
  }
);
GradientCard.displayName = "GradientCard";

export { GradientCard, cardVariants };
