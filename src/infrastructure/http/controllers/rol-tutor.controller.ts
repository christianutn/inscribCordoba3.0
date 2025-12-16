import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { RolTutorService } from '../../../application/services/rol-tutor.service';

export class RolTutorController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(RolTutorService);
            const roles = await service.getAll();
            res.status(200).json(roles);
        } catch (error) {
            next(error);
        }
    }

    static async getByCod(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(RolTutorService);
            const { cod } = req.params;
            const rol = await service.getByCod(cod);
            res.status(200).json(rol);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(RolTutorService);
            const dto = req.body;
            const rol = await service.create(dto);
            res.status(201).json(rol);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(RolTutorService);
            const { cod } = req.params;
            const dto = req.body;
            dto.cod = cod; // Ensure cod is consistent
            const rol = await service.update(dto);
            res.status(200).json(rol);
        } catch (error) {
            next(error);
        }
    }
}
