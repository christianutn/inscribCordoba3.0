import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { TipoCapacitacionService } from '../../../application/services/tipo-capacitacion.service';

export class TipoCapacitacionController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(TipoCapacitacionService);
            const tipos = await service.getAll();
            res.status(200).json(tipos);
        } catch (error) {
            next(error);
        }
    }

    static async getByCod(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(TipoCapacitacionService);
            const { cod } = req.params;
            const tipo = await service.getByCod(cod);
            res.status(200).json(tipo);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(TipoCapacitacionService);
            const dto = req.body;
            const tipo = await service.create(dto);
            res.status(201).json(tipo);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(TipoCapacitacionService);
            const { cod } = req.params;
            const dto = req.body;
            dto.cod = cod; // Ensure cod is consistent
            const tipo = await service.update(dto);
            res.status(200).json(tipo);
        } catch (error) {
            next(error);
        }
    }
}
