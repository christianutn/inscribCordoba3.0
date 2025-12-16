import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { PlataformaDictadoService } from '../../../application/services/plataforma-dictado.service';

export class PlataformaDictadoController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(PlataformaDictadoService);
            const plataformas = await service.getAll();
            res.status(200).json(plataformas);
        } catch (error) {
            next(error);
        }
    }

    static async getByCod(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(PlataformaDictadoService);
            const { cod } = req.params;
            const plataforma = await service.getByCod(cod);
            res.status(200).json(plataforma);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(PlataformaDictadoService);
            const dto = req.body;
            const plataforma = await service.create(dto);
            res.status(201).json(plataforma);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(PlataformaDictadoService);
            const { cod } = req.params;
            const dto = req.body;
            dto.cod = cod; // Ensure cod is consistent
            const plataforma = await service.update(dto);
            res.status(200).json(plataforma);
        } catch (error) {
            next(error);
        }
    }
}
