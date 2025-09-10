"use client";

import { signIn, useSession } from "next-auth/react";
import { Button, Container, Typography, Box } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard/products";
  const error = searchParams.get("error");
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "authenticated" && session?.user?.approved) {
      router.push(callbackUrl);
    }
  }, [status, session, router, callbackUrl]);

  if (status === "loading") {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Please Sign In
        </Typography>
        {error && (
          <Typography color="error" sx={{ mb: 2 }}>
            {error === "AccessDenied" ? "Your account is not approved." : "Sign-in failed. Please try again."}
          </Typography>
        )}
        <Button
          variant="contained"
          onClick={() => signIn("google", { callbackUrl })}
        >
          Sign in with Google
        </Button>
      </Box>
    </Container>
  );
}