const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // 1. Create Interview Type
    const type = await prisma.interviewType.create({
        data: { name: 'Technical', description: 'Technical interview' }
    });

    // 2. Create Interview Flow
    const flow = await prisma.interviewFlow.create({
        data: {
            description: 'Standard Dev Flow',
            interviewSteps: {
                create: [
                    { name: 'Screening', orderIndex: 1, interviewTypeId: type.id },
                    { name: 'Code Challenge', orderIndex: 2, interviewTypeId: type.id },
                    { name: 'System Design', orderIndex: 3, interviewTypeId: type.id },
                    { name: 'Offer', orderIndex: 4, interviewTypeId: type.id }
                ]
            }
        },
        include: { interviewSteps: true }
    });

    // 3. Create Company
    const company = await prisma.company.create({
        data: { name: 'Tech Corp ' + Date.now() }
    });

    // 4. Create Position
    const position = await prisma.position.create({
        data: {
            title: 'Senior Backend Engineer',
            description: 'We need a star backend dev.',
            status: 'Open',
            isVisible: true,
            location: 'Remote',
            jobDescription: 'Build scalable APIs',
            companyId: company.id,
            interviewFlowId: flow.id
        }
    });

    console.log(`Created Position with ID: ${position.id}`);

    // 5. Create Candidates and Applications
    const candidates = [
        { firstName: 'Alice', lastName: 'Smith', email: `alice${Date.now()}@test.com` },
        { firstName: 'Bob', lastName: 'Jones', email: `bob${Date.now()}@test.com` },
        { firstName: 'Charlie', lastName: 'Brown', email: `charlie${Date.now()}@test.com` }
    ];

    for (const c of candidates) {
        const cand = await prisma.candidate.create({ data: c });

        // Assign random step
        const step = flow.interviewSteps[Math.floor(Math.random() * flow.interviewSteps.length)];

        await prisma.application.create({
            data: {
                positionId: position.id,
                candidateId: cand.id,
                applicationDate: new Date(),
                currentInterviewStep: step.id
            }
        });
        console.log(`Created Candidate ${cand.firstName} applied to Position ${position.id} at step ${step.name}`);
    }

    console.log('Seeding finished.');
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
