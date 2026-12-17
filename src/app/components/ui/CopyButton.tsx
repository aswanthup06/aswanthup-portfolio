"use client";

import React from "react";
import { Copy, Check } from "lucide-react";
import { useClipboard } from "../../hooks/useClipboard";
import { SITE_CONFIG } from "../../data/site";

export interface CopyButtonProps {
  text?: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  size?: "sm" | "md";
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  text = SITE_CONFIG.email,
  label = "Copy Email",
  copiedLabel = "Email Copied!",
  className = "",
  size = "md",
}) => {
  const { copied, copy } = useClipboard();

  const sizeClasses =
    size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-5 text-sm";

  return (
    <button
      type="button"
      onClick={() => copy(text)}
      className={`
        group inline-flex items-center justify-center gap-2 rounded-pill
        bg-surface-card/90 font-medium text-text-primary shadow-xs backdrop-blur-sm transition-all duration-200
        hover:-translate-y-0.5 hover:bg-surface-card hover:text-primary hover:shadow-sm active:scale-[0.98] cursor-pointer
        ${sizeClasses}
        ${className}
      `.trim()}
      aria-label={`${label} to clipboard`}
    >
      {copied ? (
        <>
          <Check className="text-base text-primary shrink-0" size={16} />
          <span className="text-primary font-semibold">{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="text-base text-text-muted shrink-0 transition-colors group-hover:text-primary" size={16} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};

export default CopyButton;
