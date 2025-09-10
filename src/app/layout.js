// src/app/layout.js
import AuthProvider from "@/components/ui/AuthProvider";
import { CssBaseline } from "@mui/material";
import Navbar from "@/components/ui/Navbar"; // Adjust if template uses a different navbar

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CssBaseline />
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}