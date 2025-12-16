import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { PersonaService } from '../../../application/services/persona.service';

export class PersonaController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(PersonaService);
            const personas = await service.getAll();
            res.status(200).json(personas);
        } catch (error) {
            next(error);
        }
    }

    static async getByCuil(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(PersonaService);
            const { cuil } = req.params;
            const persona = await service.getByCuil(cuil);
            res.status(200).json(persona);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(PersonaService);
            const { cuil, nombre, apellido, mail, celular } = req.body;
            const persona = await service.create(cuil, nombre, apellido, mail, celular);
            res.status(201).json(persona);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(PersonaService);
            const { cuil } = req.params;
            const { nombre, apellido, mail, celular } = req.body;
            const persona = await service.update(cuil, nombre, apellido, mail, celular);
            res.status(200).json(persona);
        } catch (error) {
            next(error);
        }
    }
}
