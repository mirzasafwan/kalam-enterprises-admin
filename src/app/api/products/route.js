// src/app/api/products/route.js
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: { category: true, tags: true, reviews: true },
    });
    return new Response(JSON.stringify(products), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch products: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    if (!data) {
      return new Response(JSON.stringify({ error: "No product data provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (!data.name || !data.slug || !data.categoryId) {
      return new Response(
        JSON.stringify({ error: "Name, slug, and categoryId are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description || null,
        price: data.price ? parseFloat(data.price) : null,
        oldPrice: data.oldPrice ? parseFloat(data.oldPrice) : null,
        image: data.image || null,
        isNew: data.isNew || false,
        isPopular: data.isPopular || false,
        sku: data.sku || null,
        tags: data.tags ? { connect: data.tags.map(id => ({ id })) } : { connect: [] },
        additionalInfo: data.additionalInfo || null,
        categoryId: data.categoryId,
      },
    });
    return new Response(JSON.stringify(product), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to create product: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}