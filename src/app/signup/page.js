// src/app/signup/page.js
"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Button, Container, Typography, Box, Alert } from "@mui/material";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const { data: session, status } = useSession();
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const errorMessage = urlParams.get("error");
    if (errorMessage === "AccessDenied") {
      setError("Your account is pending approval. Please contact the admin.");
    }
  }, []);

  if (status === "authenticated") {
    router.push("/dashboard");
    return null;
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Sign Up
        </Typography>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Button
          variant="contained"
          color="primary"
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          sx={{ mt: 2 }}
        >
          Sign up with Google
        </Button>
      </Box>
    </Container>
  );
}