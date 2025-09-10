// src/app/api/reviews/route.js
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const reviews = await prisma.review.findMany({
      include: { product: true },
    });
    return new Response(JSON.stringify(reviews), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error fetching reviews:", error); // Debug log
    return new Response(JSON.stringify({ error: "Failed to fetch reviews: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    if (!data) {
      return new Response(JSON.stringify({ error: "No review data provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!data.name || !data.email || !data.rating || !data.productId) {
      return new Response(
        JSON.stringify({ error: "Name, email, rating, and productId are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    const review = await prisma.review.create({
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
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error creating review:", error); // Debug log
    return new Response(JSON.stringify({ error: "Failed to create review: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}