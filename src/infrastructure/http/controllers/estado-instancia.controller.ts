import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { EstadoInstanciaService } from '../../../application/services/estado-instancia.service';

export class EstadoInstanciaController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(EstadoInstanciaService);
            const estados = await service.getAll();
            res.status(200).json(estados);
        } catch (error) {
            next(error);
        }
    }

    static async getByCod(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(EstadoInstanciaService);
            const { cod } = req.params;
            const estado = await service.getByCod(cod);
            res.status(200).json(estado);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(EstadoInstanciaService);
            const dto = req.body;
            const estado = await service.create(dto);
            res.status(201).json(estado);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(EstadoInstanciaService);
            const { cod } = req.params;
            const dto = req.body;
            dto.cod = cod; // Ensure cod is consistent
            const estado = await service.update(dto);
            res.status(200).json(estado);
        } catch (error) {
            next(error);
        }
    }
}
