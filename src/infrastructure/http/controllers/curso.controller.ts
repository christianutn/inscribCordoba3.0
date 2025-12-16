import { Request, Response } from 'express';
import { container } from 'tsyringe';
import { CursoService } from '../../../application/services/curso.service';

export class CursoController {
    static async getAll(req: Request, res: Response) {
        const service = container.resolve(CursoService);
        const cursos = await service.getAll();
        res.json(cursos);
    }

    static async getById(req: Request, res: Response) {
        const service = container.resolve(CursoService);
        const { cod } = req.params;
        const curso = await service.getById(cod);
        res.json(curso);
    }

    static async create(req: Request, res: Response) {
        const service = container.resolve(CursoService);
        const curso = await service.create(req.body);
        res.status(201).json(curso);
    }

    static async update(req: Request, res: Response) {
        const service = container.resolve(CursoService);
        const { cod } = req.params;
        await service.update(cod, req.body);
        res.status(200).send(); // Or 204 No Content
    }
}
