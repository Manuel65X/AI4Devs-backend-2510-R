import { Request, Response } from 'express';
import { addCandidate, findCandidateById, updateCandidateStage } from '../../application/services/candidateService';

export const addCandidateController = async (req: Request, res: Response) => {
    try {
        const candidateData = req.body;
        const candidate = await addCandidate(candidateData);
        res.status(201).json({ message: 'Candidate added successfully', data: candidate });
    } catch (error: unknown) {
        if (error instanceof Error) {
            res.status(400).json({ message: 'Error adding candidate', error: error.message });
        } else {
            res.status(400).json({ message: 'Error adding candidate', error: 'Unknown error' });
        }
    }
};

export const getCandidateById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }
        const candidate = await findCandidateById(id);
        if (!candidate) {
            return res.status(404).json({ error: 'Candidate not found' });
        }
        res.json(candidate);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const updateStage = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        const { currentInterviewStep } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ message: 'Invalid Candidate ID' });
        }
        if (!currentInterviewStep || typeof currentInterviewStep !== 'number') {
            return res.status(400).json({ message: 'Invalid or missing currentInterviewStep' });
        }

        const result = await updateCandidateStage(id, currentInterviewStep);
        res.json(result);
    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'Candidate has no applications' || error.message === 'No active application found for this stage flow') {
                return res.status(404).json({ message: error.message });
            }
            if (error.message === 'Invalid step ID') {
                return res.status(400).json({ message: error.message });
            }
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

export { addCandidate };