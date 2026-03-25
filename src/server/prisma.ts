import { PrismaClient } from "@prisma/client";

declare global {
  var __openmicPrisma: PrismaClient | undefined;
}

export const prisma =
  global.__openmicPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"]
  });

if (process.env.NODE_ENV !== "production") {
  global.__openmicPrisma = prisma;
}

export function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL);
}
