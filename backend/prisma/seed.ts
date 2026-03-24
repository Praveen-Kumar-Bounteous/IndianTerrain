import { prisma } from "../src/config/prisma";

async function main() {
  console.log("Seeding started...");

  // CATEGORIES
  const categories = await prisma.category.createMany({
    data: [
      {
        name: "Shirts",
        slug: "shirts",
        imageUrl: "https://images.unsplash.com/photo-1603252109303-2751441dd157"
      },
      {
        name: "Jeans",
        slug: "jeans",
        imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
      },
      {
        name: "T-Shirts",
        slug: "tshirts",
        imageUrl: "https://images.unsplash.com/photo-1520975922284-9e0ce827c55b"
      },
      {
        name: "New Arrivals",
        slug: "new-arrivals",
        imageUrl: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47"
      }
    ],
    skipDuplicates: true
  });

  console.log("Categories seeded");

  // FETCH CATEGORIES
  const shirts = await prisma.category.findUnique({ where: { slug: "shirts" } });
  const jeans = await prisma.category.findUnique({ where: { slug: "jeans" } });
  const tshirts = await prisma.category.findUnique({ where: { slug: "tshirts" } });
  const newArrivals = await prisma.category.findUnique({ where: { slug: "new-arrivals" } });

  // PRODUCTS
  const product1 = await prisma.product.create({
    data: {
      title: "Casual Cotton Shirt",
      description: "Comfortable cotton shirt for everyday wear",
      price: 1299,

      sizes: ["S", "M", "L", "XL"],
      colors: ["Blue", "White"],

      categories: {
        connect: [
          { id: shirts?.id },
          { id: newArrivals?.id }
        ]
      },

      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
            isPrimary: true
          },
          {
            url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"
          }
        ]
      }
    }
  });

  const product2 = await prisma.product.create({
    data: {
      title: "Slim Fit Jeans",
      description: "Stylish slim fit denim jeans",
      price: 1999,

      sizes: ["M", "L", "XL"],
      colors: ["Black", "Blue"],

      categories: {
        connect: [
          { id: jeans?.id }
        ]
      },

      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1582552938357-32b906df40cb",
            isPrimary: true
          },
          {
            url: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7"
          }
        ]
      }
    }
  });

  const product3 = await prisma.product.create({
    data: {
      title: "Graphic T-Shirt",
      description: "Trendy printed t-shirt",
      price: 799,

      sizes: ["S", "M", "L"],
      colors: ["Black", "White"],

      categories: {
        connect: [
          { id: tshirts?.id },
          { id: newArrivals?.id }
        ]
      },

      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
            isPrimary: true
          }
        ]
      }
    }
  });

  console.log("Products seeded");

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error("Error while seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });