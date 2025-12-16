import { Request, Response } from 'express';
import { container } from 'tsyringe';
import { TipoCertificacionService } from '../../../application/services/tipo-certificacion.service';

export class TipoCertificacionController {
    static async getAll(req: Request, res: Response) {
        const service = container.resolve(TipoCertificacionService);
        const result = await service.getAll();
        res.status(200).json(result);
    }

    static async getByCod(req: Request, res: Response) {
        const service = container.resolve(TipoCertificacionService);
        const { cod } = req.params;
        const result = await service.getByCod(cod);
        res.status(200).json(result);
    }

    static async create(req: Request, res: Response) {
        const service = container.resolve(TipoCertificacionService);
        const result = await service.create(req.body);
        res.status(201).json(result);
    }

    static async update(req: Request, res: Response) {
        const service = container.resolve(TipoCertificacionService);
        const { cod } = req.params;
        const result = await service.update(cod, req.body);
        res.status(200).json(result);
    }

    static async delete(req: Request, res: Response) {
        const service = container.resolve(TipoCertificacionService);
        const { cod } = req.params;
        const result = await service.delete(cod);
        res.status(204).send();
    }
}
