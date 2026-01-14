const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const steps = await prisma.interviewStep.findMany();
    console.log(JSON.stringify(steps, null, 2));
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
