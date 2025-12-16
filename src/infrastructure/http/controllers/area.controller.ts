import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { AreaService } from '../../../application/services/area.service';
import { CreateAreaDto, UpdateAreaDto } from '../../../application/dtos/create-area.dto';


export class AreaController {
    static async getAll(req: Request, res: Response) {
        const service = container.resolve(AreaService);
        const areas = await service.getAll();
        res.status(200).json(areas);
    }

    static async create(req: Request, res: Response) {
        const service = container.resolve(AreaService);
        const area = await service.create(req.body);
        res.status(201).json(area);
    }

    static async update(req: Request, res: Response) {
        const service = container.resolve(AreaService);
        const area = await service.update(req.body);
        res.status(201).json(area);
    }
}
