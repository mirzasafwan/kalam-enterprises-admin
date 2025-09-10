// src/components/ui/ProductTable.js
"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Button,
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";
import ProductCategoryForm from "@/components/ui/ProductCategoryForm";

export default function ProductTable({ initialProducts, initialCategories }) {
  const [products, setProducts] = useState(initialProducts || []);
  const [categories, setCategories] = useState(initialCategories || []);
  const [editProduct, setEditProduct] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch products");
      }
      const data = await response.json();
      console.log("Fetched products:", data); // Debug log
      setProducts(data);
      setError(null);
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch categories");
      }
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setError(error.message);
    }
  };

  useEffect(() => {
    if (!initialProducts || initialProducts.length === 0) {
      fetchProducts(); // Fetch products if initialProducts is empty
    }
    if (!initialCategories || initialCategories.length === 0) {
      fetchCategories(); // Fetch categories if initialCategories is empty
    }
  }, [initialProducts, initialCategories]);

  const handleEdit = (product) => {
    const editData = {
      id: product.id,
      name: product.name || "",
      slug: product.slug || "",
      description: product.description || "",
      price: product.price != null ? product.price.toString() : "",
      oldPrice: product.oldPrice != null ? product.oldPrice.toString() : "",
      image: product.image || "",
      isNew: !!product.isNew,
      isPopular: !!product.isPopular,
      sku: product.sku || "",
      tags: Array.isArray(product.tags) ? product.tags : [],
      additionalInfo: product.additionalInfo || {},
      categoryId: product.categoryId || "",
    };
    console.log("editProduct data:", editData);
    setEditProduct(editData);
    setIsFormOpen(true);
  };

  const handleAddProduct = () => {
    setEditProduct(null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditProduct(null);
    setIsFormOpen(false);
  };

  // Calculate average rating and review count
 const getProductStats = (product) => {

  // Only include approved reviews
  const reviews = Array.isArray(product.reviews)
    ? product.reviews.filter((review) => review.approved)
    : [];

  const reviewCount = reviews.length;

  const averageRating =
    reviewCount > 0
      ? (reviews.reduce((sum, review) => sum + (review.rating || 0), 0) / reviewCount).toFixed(1)
      : "";

  return { reviewCount, averageRating };
};
  return (
    <Box sx={{ mb: 2 }}>
      <Button variant="contained" onClick={handleAddProduct} sx={{ mb: 2 }}>
        Add Product/Category
      </Button>
      {loading && <CircularProgress sx={{ display: "block", mx: "auto", my: 2 }} />}
      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}
      {!loading && products.length === 0 && !error && (
        <Typography sx={{ mb: 2 }}>No products found.</Typography>
      )}
      <ProductCategoryForm
        categories={categories}
        setCategories={setCategories}
        setProducts={setProducts}
        editProduct={editProduct}
        isFormOpen={isFormOpen}
        onClose={handleCloseForm}
      />
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Old Price</TableCell>
              <TableCell>Average Rating</TableCell>
              <TableCell>Review Count</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell>Tags</TableCell>
              <TableCell>Additional Info</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => {
              const { reviewCount, averageRating } = getProductStats(product);
              return (
                <TableRow key={product.id}>
                  <TableCell>{product.name || ""}</TableCell>
                  <TableCell>{product.category?.name || ""}</TableCell>
                  <TableCell>{product.price?.toFixed(2) || ""}</TableCell>
                  <TableCell>{product.oldPrice?.toFixed(2) || ""}</TableCell>
                  <TableCell>{averageRating}</TableCell>
                  <TableCell>{reviewCount}</TableCell>
                  <TableCell>{product.sku || ""}</TableCell>
                  <TableCell>
                    {Array.isArray(product.tags)
                      ? product.tags.map((t) => t.name).join(", ") || ""
                      : ""}
                  </TableCell>
                  <TableCell>
                    {product.additionalInfo && Object.keys(product.additionalInfo).length > 0
                      ? Object.entries(product.additionalInfo)
                          .map(([key, value]) => `${key}: ${value}`)
                          .join(", ")
                      : ""}
                  </TableCell>
                  <TableCell>{new Date(product.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Button variant="outlined" size="small" onClick={() => handleEdit(product)}>
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}