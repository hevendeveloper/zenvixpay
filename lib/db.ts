import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

let prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter
  });
// In dev, schema can evolve while the server stays up. If we generated a new client (new models),
// the cached global PrismaClient instance may not have the new delegates (e.g. prisma.purchase).
// Refresh it to avoid runtime "undefined (reading 'findMany')" errors.
if (process.env.NODE_ENV !== "production") {
  const hasPurchase = typeof (prisma as any).purchase !== "undefined";
  if (!hasPurchase) {
    prisma = new PrismaClient({ adapter });
    globalForPrisma.prisma = prisma;
  } else {
    globalForPrisma.prisma = prisma;
  }
}

export { prisma };
