// IMPORTANT: THIS FILE IS COPIED FROM THE SHADCN DOCUMENTATION.
// IT IS NOT PART OF THE LIBRARY AND IS ONLY HERE FOR DEMO PURPOSES.
// @see https://ui.shadcn.com/docs/dark-mode/next
"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes/dist/types"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
