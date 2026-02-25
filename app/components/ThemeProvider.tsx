"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
// Yahan hum direct 'dist/types' ke bajaye ComponentProps use karenge jo zyada safe hai
import { type ComponentProps } from "react";

export function ThemeProvider({ 
  children, 
  ...props 
}: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}