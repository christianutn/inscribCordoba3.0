import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { MinisterioService } from '../../../application/services/ministerio.service';
import { CreateMinisterioDto } from '../../../application/dtos/create-ministerio.dto';


export class MinisterioController {
    static async getAll(req: Request, res: Response) {
        const service = container.resolve(MinisterioService);
        const ministerios = await service.getAll();
        res.status(200).json(ministerios);
    }

    static async create(req: Request, res: Response) {
        const service = container.resolve(MinisterioService);
        const ministerio = await service.create(req.body);
        res.status(201).json(ministerio);
    }

    static async update(req: Request, res: Response) {
        const service = container.resolve(MinisterioService);
        const ministerio = await service.update(req.body);
        res.status(201).json(ministerio);
    }
}
