import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";
 

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
    adapter,
});

const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("PostgreSQL connected successfully");
    } catch (error) {
        console.error("Error connecting to PostgreSQL:", error);
        process.exit(1);
    }
};

export { prisma };
export default connectDB;