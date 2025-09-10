// src/app/api/reviews/[id]/route.js
import prisma from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const data = await request.json();
    if (!data) {
      return new Response(JSON.stringify({ error: "No review data provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // If only updating 'approved' status (e.g., from Approve/Reject button)
    if (Object.keys(data).length === 1 && "approved" in data) {
      const review = await prisma.review.update({
        where: { id },
        data: {
          approved: data.approved,
          updatedAt: new Date(), // Ensure updatedAt is set
        },
      });
      return new Response(JSON.stringify(review), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    // For full review updates (e.g., editing name, email, rating, etc.)
    if (!data.name || !data.email || !data.rating || !data.productId) {
      return new Response(
        JSON.stringify({ error: "Name, email, rating, and productId are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const review = await prisma.review.update({
      where: { id },
      data: {
        name: data.name,
        email: data.email,
        message: data.message || null,
        rating: parseFloat(data.rating),
        approved: data.approved || false,
        productId: data.productId,
      },
    });
    return new Response(JSON.stringify(review), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to update review: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    await prisma.review.delete({
      where: { id },
    });
    return new Response(null, {
      status: 204,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to delete review: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}