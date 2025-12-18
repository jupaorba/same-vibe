import "dotenv/config";
import { PrismaClient } from "./src/generated/client/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "reb0@mail.com";
  const newPassword = "password123";

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const updatedUser = await prisma.user.update({
      where: { email },
      data: { password: hashedPassword },
    });
    console.log(`Password for ${email} has been reset to: ${newPassword}`);
    console.log("Updated user:", updatedUser.id);
  } catch (e) {
    console.error("Error updating password:", e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
