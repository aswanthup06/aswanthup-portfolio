"use client";

import React, { ReactNode } from "react";
import { MdOutlineArrowOutward } from "react-icons/md";
import { useContactModal } from "../../context/ContactModalContext";

export interface ContactModalButtonProps {
  children?: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  showIcon?: boolean;
}

export const ContactModalButton: React.FC<ContactModalButtonProps> = ({
  children = "Get in Touch",
  className = "",
  variant = "primary",
  size = "md",
  icon = <MdOutlineArrowOutward aria-hidden="true" className="text-base" />,
  showIcon = true,
}) => {
  const { openModal } = useContactModal();

  const variantClasses = {
    primary: "btn-primary font-semibold",
    secondary:
      "bg-surface-card/90 text-text-primary shadow-xs backdrop-blur-sm font-medium hover:bg-surface-card hover:text-primary hover:shadow-sm",
    outline:
      "bg-surface-subtle text-text-primary font-medium hover:bg-surface-muted hover:text-primary",
  }[variant];

  const sizeClasses = {
    sm: "h-8 px-4 text-xs",
    md: "h-10 px-6 text-sm",
    lg: "h-10 px-6 text-sm",
  }[size];

  return (
    <button
      type="button"
      onClick={openModal}
      className={`
        group inline-flex items-center justify-center gap-2 rounded-pill
        transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer
        ${sizeClasses}
        ${variantClasses}
        ${className}
      `.trim()}
    >
      <span>{children}</span>
      {showIcon && icon}
    </button>
  );
};

export default ContactModalButton;
