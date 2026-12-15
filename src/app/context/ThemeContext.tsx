"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeId =
  | "emerald"
  | "blue"
  | "obsidian"
  | "darkroom"
  | "newsprint"
  | "oxblood"
  | "graphite";
export type RadiusMode = "small" | "rounded";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  primary: string;
  secondary: string;
  surface: string;
  isDark?: boolean;
}

export const THEMES: ThemeOption[] = [
  {
    id: "blue",
    name: "Prussian & Mist",
    description: "Cool mist & steel-ocean blue",
    primary: "#1B4965",
    secondary: "#5FA8D3",
    surface: "#ECEFF2",
  },
  {
    id: "obsidian",
    name: "Moss & Charcoal",
    description: "Dark charcoal-moss with viridian sage",
    primary: "#52B788",
    secondary: "#95D5B2",
    surface: "#0F1012",
    isDark: true,
  },
  {
    id: "emerald",
    name: "Pine & Linen",
    description: "Warm linen & deep pine green",
    primary: "#1F4D3A",
    secondary: "#6B8F71",
    surface: "#F2F1EC",
  },
  {
    id: "darkroom",
    name: "Darkroom",
    description: "Warm dark with vermilion & sand",
    primary: "#F26B3A",
    secondary: "#E6C98F",
    surface: "#0E0D0B",
    isDark: true,
  },
  {
    id: "newsprint",
    name: "Newsprint",
    description: "Editorial warm paper & signal red",
    primary: "#D9421C",
    secondary: "#1F4D3A",
    surface: "#F4F0E8",
  },
  {
    id: "oxblood",
    name: "Oxblood & Cream",
    description: "Moody dark with apricot & sage",
    primary: "#E8946A",
    secondary: "#A9B98B",
    surface: "#140B0C",
    isDark: true,
  },
  {
    id: "graphite",
    name: "Graphite & Chartreuse",
    description: "Cool dark with chartreuse accent",
    primary: "#C6F432",
    secondary: "#ECEDEA",
    surface: "#0F1012",
    isDark: true,
  },
];

export const DEFAULT_THEME: ThemeId = "blue";
export const DEFAULT_RADIUS: RadiusMode = "rounded";
const STORAGE_KEY = "portfolio-theme";
const RADIUS_STORAGE_KEY = "portfolio-radius";

function isValidTheme(value: string | null): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}

function isValidRadius(value: string | null): value is RadiusMode {
  return value === "small" || value === "rounded";
}

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  themes: ThemeOption[];
  radius: RadiusMode;
  setRadius: (radius: RadiusMode) => void;
  resetTheme: () => void;
  isCustomized: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    if (typeof window === "undefined") return DEFAULT_THEME;
    try {
      const storedTheme = localStorage.getItem(STORAGE_KEY);
      return isValidTheme(storedTheme) ? storedTheme : DEFAULT_THEME;
    } catch {
      return DEFAULT_THEME;
    }
  });

  const [radius, setRadiusState] = useState<RadiusMode>(() => {
    if (typeof window === "undefined") return DEFAULT_RADIUS;
    try {
      const storedRadius = localStorage.getItem(RADIUS_STORAGE_KEY);
      return isValidRadius(storedRadius) ? storedRadius : DEFAULT_RADIUS;
    } catch {
      return DEFAULT_RADIUS;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-radius", radius);
  }, [theme, radius]);

  const setTheme = (next: ThemeId) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const setRadius = (next: RadiusMode) => {
    setRadiusState(next);
    document.documentElement.setAttribute("data-radius", next);
    try {
      localStorage.setItem(RADIUS_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const resetTheme = () => {
    setThemeState(DEFAULT_THEME);
    document.documentElement.setAttribute("data-theme", DEFAULT_THEME);
    setRadiusState(DEFAULT_RADIUS);
    document.documentElement.setAttribute("data-radius", DEFAULT_RADIUS);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(RADIUS_STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const isCustomized = theme !== DEFAULT_THEME || radius !== DEFAULT_RADIUS;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        themes: THEMES,
        radius,
        setRadius,
        resetTheme,
        isCustomized,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
