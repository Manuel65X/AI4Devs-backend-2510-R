import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getCandidatesByPositionId = async (positionId: number) => {
    // Verify position exists
    const position = await prisma.position.findUnique({
        where: { id: positionId }
    });

    if (!position) {
        throw new Error('Position not found');
    }

    const applications = await prisma.application.findMany({
        where: { positionId },
        include: {
            candidate: true,
            interviewStep: true,
            interviews: true
        }
    });

    return applications.map(app => {
        const fullName = `${app.candidate.firstName} ${app.candidate.lastName}`;
        const totalScore = app.interviews.reduce((sum, interview) => sum + (interview.score || 0), 0);
        const averageScore = app.interviews.length > 0 ? totalScore / app.interviews.length : 0;

        return {
            candidateId: app.candidateId,
            fullName,
            currentInterviewStep: app.interviewStep, // Return the whole object or just name? Request says "currentInterviewStep (desde application)". Usually ID or Object. I'll return Object to be safe/richer.
            averageScore
        };
    });
};
