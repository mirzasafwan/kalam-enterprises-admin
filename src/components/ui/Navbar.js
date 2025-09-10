// src/components/ui/Navbar.js
"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import Link from "next/link";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Admin Dashboard
        </Typography>
        <Box>
          {session ? (
            <>
              <Button color="inherit" component={Link} href="/dashboard">
                Dashboard
              </Button>
              {/* <Button color="inherit" onClick={() => signOut({ callbackUrl: "/login" })}>
                Logout
              </Button> */}
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} href="/login">
                Login
              </Button>
              {/* <Button color="inherit" component={Link} href="/signup">
                Sign Up
              </Button> */}
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}