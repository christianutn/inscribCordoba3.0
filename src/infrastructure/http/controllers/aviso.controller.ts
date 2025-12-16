import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { AvisoService } from '../../../application/services/aviso.service';
import { CreateAvisoDto, UpdateAvisoDto } from '../../../application/dtos/aviso.dto';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { AppError } from '../../../domain/errors/AppError';

export class AvisoController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(AvisoService);
            const avisos = await service.getAll();
            res.status(200).json(avisos);
        } catch (error) {
            next(error);
        }
    }

    static async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(AvisoService);
            const { id } = req.params;
            const aviso = await service.getById(Number(id));
            res.status(200).json(aviso);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(AvisoService);
            const aviso = await service.create(req.body);
            res.status(201).json(aviso);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(AvisoService);
            const { id } = req.params;
            await service.update(req.body);
            const updatedAviso = await service.getById(Number(id));
            res.status(200).json(updatedAviso);
        } catch (error) {
            next(error);
        }
    }

    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(AvisoService);
            const { id } = req.params;
            await service.delete(Number(id));
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
}
