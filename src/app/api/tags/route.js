// src/app/api/tags/route.js
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const tags = await prisma.tag.findMany();
    return new Response(JSON.stringify(tags), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch tags: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(request) {
  try {
    const { name } = await request.json();
    if (!name) {
      return new Response(
        JSON.stringify({ error: "Tag name is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    const tag = await prisma.tag.create({
      data: { name },
    });
    return new Response(JSON.stringify(tag), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to create tag: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}