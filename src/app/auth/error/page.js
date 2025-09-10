// src/app/auth/error/page.js
"use client";

import { useRouter } from "next/navigation";
import { Button, Container, Typography, Box, Alert } from "@mui/material";

export default function ErrorPage() {
  const router = useRouter();
  const error = new URLSearchParams(window.location.search).get("error");

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Authentication Error
        </Typography>
        {error === "AccessDenied" && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Your account is pending approval. Please contact the admin.
          </Alert>
        )}
        <Button
          variant="outlined"
          color="primary"
          onClick={() => router.push("/login")}
          sx={{ mt: 2, ml: 2 }}
        >
          Back to Login
        </Button>
      </Box>
    </Container>
  );
}