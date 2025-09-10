// src/app/dashboard/reviews/page.js
import prisma from "@/lib/prisma";
import { Container, Typography, Box } from "@mui/material";
import ReviewTable from "@/components/ui/ReviewTable";

export default async function ReviewsPage() {
  try {
    const reviews = await prisma.review.findMany({
      include: { product: true },
    });

    return (
      <Container maxWidth="lg">
        <Box sx={{ mt: 4 }}>
          <Typography variant="h4" gutterBottom>
            Reviews
          </Typography>
          <ReviewTable initialReviews={reviews} />
        </Box>
      </Container>
    );
  } catch (error) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ mt: 4 }}>
          <Typography variant="h4" color="error">
            Error loading reviews: {error.message}
          </Typography>
        </Box>
      </Container>
    );
  }
}