// src/app/dashboard/products/page.js
import prisma from "@/lib/prisma";
import { Container, Typography, Box } from "@mui/material";
import ProductTable from "@/components/ui/ProductTable";

export default async function ProductsPage() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        tags: true,
        reviews: true,
      },
    });
    const categories = await prisma.category.findMany();
    // console.log("Server-side products:", products); // Debug log
    return (
      <Container maxWidth="lg">
        <Box sx={{ mt: 4 }}>
          <Typography variant="h4" gutterBottom>
            Products
          </Typography>
          <ProductTable initialProducts={products} initialCategories={categories} />
        </Box>
      </Container>
    );
  } catch (error) {
    console.error("Error loading products:", error);
    return (
      <Container maxWidth="lg">
        <Box sx={{ mt: 4 }}>
          <Typography variant="h4" color="error">
            Error loading products: {error.message}
          </Typography>
        </Box>
      </Container>
    );
  }
}