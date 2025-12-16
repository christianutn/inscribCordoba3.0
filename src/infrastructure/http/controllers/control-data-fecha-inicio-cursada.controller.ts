import { Request, Response } from 'express';
import { container } from 'tsyringe';
import { ControlDataFechaInicioCursadaService } from '../../../application/services/control-data-fecha-inicio-cursada.service';

export class ControlDataFechaInicioCursadaController {
    static async getAll(_req: Request, res: Response): Promise<void> {
        const service = container.resolve(ControlDataFechaInicioCursadaService);
        const data = await service.getAll();
        res.json(data);
    }

    static async getById(req: Request, res: Response): Promise<void> {
        const service = container.resolve(ControlDataFechaInicioCursadaService);
        const id = parseInt(req.params.id, 10);
        const data = await service.getById(id);
        res.json(data);
    }

    static async create(req: Request, res: Response): Promise<void> {
        const service = container.resolve(ControlDataFechaInicioCursadaService);
        const data = await service.create(req.body);
        res.status(201).json(data);
    }

    static async update(req: Request, res: Response): Promise<void> {
        const service = container.resolve(ControlDataFechaInicioCursadaService);
        const id = parseInt(req.params.id, 10);
        await service.update(id, req.body);
        res.status(204).send();
    }
}
