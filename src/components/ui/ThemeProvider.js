// src/components/ui/ThemeProvider.js
"use client";

import { ThemeProvider } from "@mui/material/styles";
import theme from "@/styles/theme";

export default function CustomThemeProvider({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}