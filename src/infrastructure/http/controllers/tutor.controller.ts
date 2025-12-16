import { Request, Response } from 'express';
import { container } from 'tsyringe';
import { plainToInstance } from 'class-transformer';
import { TutorService } from '../../../application/services/tutor.service';
import { TutorResponseDto } from '../../../application/dtos/tutor/TutorResponseDto';

export class TutorController {
    static async create(req: Request, res: Response): Promise<void> {
        const service = container.resolve(TutorService);

        const tutor = await service.create(req.body);

        const response = plainToInstance(TutorResponseDto, tutor, {
            excludeExtraneousValues: true,
        });

        res.status(201).json(response);
    }

    static async getAll(req: Request, res: Response): Promise<void> {
        const service = container.resolve(TutorService);
        const tutors = await service.getAll();

        const response = plainToInstance(TutorResponseDto, tutors, {
            excludeExtraneousValues: true,
        });

        res.status(200).json(response);
    }
}
