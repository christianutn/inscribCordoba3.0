import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { RolService } from '../../../application/services/rol.service';

export class RolController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(RolService);
            const roles = await service.getAll();
            res.status(200).json(roles);
        } catch (error) {
            next(error);
        }
    }

    static async getByCod(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(RolService);
            const { cod } = req.params;
            const rol = await service.getByCod(cod);
            res.status(200).json(rol);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(RolService);
            const { cod, nombre } = req.body;
            const rol = await service.create(cod, nombre);
            res.status(201).json(rol);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(RolService);
            const { cod } = req.params;
            const { nombre } = req.body;
            const rol = await service.update(cod, nombre);
            res.status(200).json(rol);
        } catch (error) {
            next(error);
        }
    }
}
