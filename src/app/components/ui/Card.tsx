"use client";

import React, { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { SPRING_SMOOTH } from "../../lib/animations";

export interface CardProps extends HTMLMotionProps<"div"> {
  variant?: "glass" | "solid" | "subtle";
  rounded?: "md" | "lg" | "xl";
  interactive?: boolean;
  children: ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = "glass",
  rounded = "xl",
  interactive = false,
  children,
  className = "",
  ...props
}) => {
  const roundedClasses = {
    md: "rounded-control",
    lg: "rounded-card",
    xl: "rounded-card",
  }[rounded];

  const variantClasses = {
    glass: "bg-surface-card/85 backdrop-blur-md shadow-xs",
    solid: "bg-surface-card shadow-sm",
    subtle: "bg-surface-subtle",
  }[variant];

  return (
    <motion.div
      whileHover={
        interactive
          ? {
              y: -5,
              transition: SPRING_SMOOTH,
            }
          : undefined
      }
      className={`
        ${roundedClasses} p-6 transition-all duration-300
        ${interactive ? "hover:shadow-xl cursor-pointer" : ""}
        ${variantClasses}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
};
