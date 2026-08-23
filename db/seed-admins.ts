import bcrypt from "bcryptjs";
import { db } from "./index";
import { admins } from "./schema";

async function seed() {
  await db.insert(admins).values([
    {
      name: "Admin",
      email: "admin@digiflix.id",
      passwordHash: await bcrypt.hash("admin123", 10),
      role: "admin",
      status: "active",
    },
    {
      name: "Staff",
      email: "staff@digiflix.id",
      passwordHash: await bcrypt.hash("staff123", 10),
      role: "staff",
      status: "active",
    },
  ]);

  console.log("Seed akun selesai. Dev credential:");
  console.log("  admin@digiflix.id / admin123 (role: admin)");
  console.log("  staff@digiflix.id / staff123 (role: staff)");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
