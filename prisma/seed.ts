import { createSeedSnapshot } from "../src/server/data/seed-state";
import { prisma } from "../src/server/prisma";
import { replaceSnapshot } from "../src/server/repositories/snapshot-persistence";

async function main() {
  const snapshot = createSeedSnapshot();
  await replaceSnapshot(prisma, snapshot);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
