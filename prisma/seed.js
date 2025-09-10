// prisma/seed.js
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.review.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.tag.deleteMany();

  const category1 = await prisma.category.create({
    data: { name: "Oil Change" },
  });
  const category2 = await prisma.category.create({
    data: { name: "Tire Service" },
  });

  const tag1 = await prisma.tag.create({
    data: { name: "synthetic" },
  });
  const tag2 = await prisma.tag.create({
    data: { name: "engine" },
  });

  // Ensure the product with the given ID exists (assuming it's Castrol EDGE A3/B4)
  const product1 = await prisma.product.create({
    data: {
      id: "b1368e95-d2d7-405b-aa17-d9fb94c1223f", // Use provided product ID
      name: "Castrol EDGE A3/B4",
      slug: "castrol-edge-a3b4",
      description: "High-performance synthetic motor oil",
      price: 10.99,
      oldPrice: 12.99,
      image: "https://example.com/castrol-edge.jpg",
      isNew: true,
      isPopular: true,
      sku: "OIL-001",
      tags: { connect: [{ id: tag1.id }, { id: tag2.id }] },
      additionalInfo: {
        viscosity: "5W-30",
        certifications: "API SN, ACEA A3/B4",
      },
      categoryId: category1.id,
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: "Michelin Pilot Sport 4",
      slug: "michelin-pilot-sport-4",
      description: "High-performance summer tire",
      price: 150.0,
      oldPrice: 180.0,
      image: "https://example.com/michelin-pilot.jpg",
      isNew: false,
      isPopular: true,
      sku: "TIRE-001",
      tags: { connect: [{ id: tag1.id }] },
      additionalInfo: {
        size: "225/40R18",
        loadRating: "92Y",
      },
      categoryId: category2.id,
    },
  });

  // Add three test reviews for the product with ID b1368e95-d2d7-405b-aa17-d9fb94c1223f
  await prisma.review.createMany({
    data: [
      {
        name: "John Doe",
        email: "john@example.com",
        message: "Fantastic oil, engine runs smoothly!",
        rating: 4.7,
        approved: true,
        productId: product1.id, // b1368e95-d2d7-405b-aa17-d9fb94c1223f
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        message: "Good quality but slightly expensive.",
        rating: 3.8,
        approved: false,
        productId: product1.id,
      },
      {
        name: "Alice Brown",
        email: "alice@example.com",
        message: "Really improved my car's performance!",
        rating: 4.9,
        approved: true,
        productId: product1.id,
      },
    ],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });