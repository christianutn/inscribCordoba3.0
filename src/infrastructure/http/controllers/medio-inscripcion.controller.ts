import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { MedioInscripcionService } from '../../../application/services/medio-inscripcion.service';

export class MedioInscripcionController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(MedioInscripcionService);
            const medios = await service.getAll();
            res.status(200).json(medios);
        } catch (error) {
            next(error);
        }
    }

    static async getByCod(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(MedioInscripcionService);
            const { cod } = req.params;
            const medio = await service.getByCod(cod);
            res.status(200).json(medio);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(MedioInscripcionService);
            const dto = req.body;
            const medio = await service.create(dto);
            res.status(201).json(medio);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(MedioInscripcionService);
            const { cod } = req.params;
            const dto = req.body;
            dto.cod = cod; // Ensure cod is consistent
            const medio = await service.update(dto);
            res.status(200).json(medio);
        } catch (error) {
            next(error);
        }
    }
}
