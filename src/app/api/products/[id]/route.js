// src/app/api/products/[id]/route.js
import prisma from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const { id } = params;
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
    const product = await prisma.product.update({
      where: { id },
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
        tags: data.tags ? { set: data.tags.map(id => ({ id })) } : { set: [] },
        additionalInfo: data.additionalInfo || null,
        categoryId: data.categoryId,
      },
    });
    return new Response(JSON.stringify(product), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to update product: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}