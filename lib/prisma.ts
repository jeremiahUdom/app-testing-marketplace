// import { PrismaClient } from "@/generated/prisma/client"
// import { withAccelerate } from "@prisma/extension-accelerate"
 
// const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }
 
// export const prisma =
//   globalForPrisma.prisma || new PrismaClient({
//     accelerateUrl: process.env.DATABASE_URL as string
//   }).$extends(withAccelerate())
 
// if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma


// FOR LOCAL DEVELOPMENT
import { PrismaClient } from "@/generated/prisma/client";
import {PrismaPg} from "@prisma/adapter-pg"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
  max: 10,
});

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}