import "dotenv/config";
import { PrismaClient } from "../../generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString = process.env.DATABASE_URL;

// 1. Setup the pg pool
const pool = new pg.Pool({ connectionString });

// 2. Setup the adapter
const adapter = new PrismaPg(pool);

// 3. Pass the adapter to the constructor
const prisma = new PrismaClient({ adapter });

export default prisma;