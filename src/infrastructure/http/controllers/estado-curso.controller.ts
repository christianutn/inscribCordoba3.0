import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { EstadoCursoService } from '../../../application/services/estado-curso.service';

export class EstadoCursoController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(EstadoCursoService);
            const estados = await service.getAll();
            res.status(200).json(estados);
        } catch (error) {
            next(error);
        }
    }

    static async getByCodigo(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(EstadoCursoService);
            const { codigo } = req.params;
            const estado = await service.getByCodigo(codigo);
            res.status(200).json(estado);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(EstadoCursoService);
            const dto = req.body;
            const estado = await service.create(dto);
            res.status(201).json(estado);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(EstadoCursoService);
            const { codigo } = req.params;
            const dto = req.body;
            dto.codigo = codigo; // Ensure codigo is consistent
            const estado = await service.update(dto);
            res.status(200).json(estado);
        } catch (error) {
            next(error);
        }
    }
}
