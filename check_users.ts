import "dotenv/config";
import { PrismaClient } from "./src/generated/client/client";

const prisma = new PrismaClient();

async function main() {
  try {
    const users = await prisma.user.findMany();
    console.log("Users found:", users.length);
    users.forEach((u) => {
      console.log(
        `- Email: ${u.email}, Name: ${u.name}, ID: ${
          u.id
        }, Password (first 10 chars): ${u.password.substring(0, 10)}...`
      );
    });
  } catch (e) {
    console.error("Error fetching users:", e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
