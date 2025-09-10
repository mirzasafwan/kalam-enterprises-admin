// src/components/ui/ReviewTable.js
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControlLabel,
  Checkbox,
  Typography,
} from "@mui/material";

export default function ReviewTable({ initialReviews }) {
  const [reviews, setReviews] = useState(initialReviews);
  const [editReview, setEditReview] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [error, setError] = useState(null);

  const fetchReviews = async () => {
    try {
      const response = await fetch("/api/reviews", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to fetch reviews");
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      setError(error.message);
    }
  };

  const handleEdit = (review) => {
    setEditReview({
      id: review.id,
      name: review.name || "",
      email: review.email || "",
      message: review.message || "",
      rating: review.rating != null ? review.rating.toString() : "",
      approved: !!review.approved,
      productId: review.productId,
    });
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditReview(null);
    setIsFormOpen(false);
    setError(null);
  };

  const handleApproveReject = async (reviewId, approved) => {
    try {
      const response = await fetch(`/api/reviews/${reviewId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved }),
      });
      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error || "Failed to update review");
      }
      await fetchReviews();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!editReview.name || !editReview.email || !editReview.rating) {
        setError("Name, email, and rating are required");
        return;
      }
      const reviewData = {
        name: editReview.name,
        email: editReview.email,
        message: editReview.message || null,
        rating: parseFloat(editReview.rating),
        approved: editReview.approved,
        productId: editReview.productId,
      };

      const response = await fetch(`/api/reviews/${editReview.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewData),
      });

      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error || "Failed to update review");
      }

      await fetchReviews();
      handleCloseForm();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Box sx={{ mb: 2 }}>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Message</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Approved</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reviews.map((review) => (
              <TableRow key={review.id}>
                <TableCell>{review.product?.name || "N/A"}</TableCell>
                <TableCell>{review.name}</TableCell>
                <TableCell>{review.email}</TableCell>
                <TableCell>{review.message || "N/A"}</TableCell>
                <TableCell>{review.rating}</TableCell>
                <TableCell>{review.approved ? "Yes" : "No"}</TableCell>
                <TableCell>{new Date(review.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleApproveReject(review.id, !review.approved)}
                    sx={{ mr: 1 }}
                  >
                    {review.approved ? "Reject" : "Approve"}
                  </Button>
                  <Button variant="outlined" size="small" onClick={() => handleEdit(review)}>
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Dialog open={isFormOpen} onClose={handleCloseForm} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Review</DialogTitle>
        <DialogContent>
          {error && (
            <Typography color="error" sx={{ mb: 2 }}>
              {error}
            </Typography>
          )}
          <form onSubmit={handleReviewSubmit}>
            <TextField
              label="Name"
              value={editReview?.name || ""}
              onChange={(e) => setEditReview({ ...editReview, name: e.target.value })}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Email"
              value={editReview?.email || ""}
              onChange={(e) => setEditReview({ ...editReview, email: e.target.value })}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Message"
              value={editReview?.message || ""}
              onChange={(e) => setEditReview({ ...editReview, message: e.target.value })}
              fullWidth
              margin="normal"
              multiline
            />
            <TextField
              label="Rating"
              type="number"
              value={editReview?.rating || ""}
              onChange={(e) => setEditReview({ ...editReview, rating: e.target.value })}
              fullWidth
              margin="normal"
              required
              inputProps={{ min: 0, max: 5, step: 0.1 }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={editReview?.approved || false}
                  onChange={(e) => setEditReview({ ...editReview, approved: e.target.checked })}
                />
              }
              label="Approved"
            />
            <DialogActions>
              <Button onClick={handleCloseForm}>Cancel</Button>
              <Button type="submit" variant="contained">
                Update Review
              </Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </Box>
  );
}