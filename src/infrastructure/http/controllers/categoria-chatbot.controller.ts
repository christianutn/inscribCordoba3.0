import { Request, Response, NextFunction } from 'express';
import { container } from 'tsyringe';
import { CategoriaChatbotService } from '../../../application/services/categoria-chatbot.service';

export class CategoriaChatbotController {
    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(CategoriaChatbotService);
            const categorias = await service.getAll();
            res.status(200).json(categorias);
        } catch (error) {
            next(error);
        }
    }

    static async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(CategoriaChatbotService);
            const { id } = req.params;
            const categoria = await service.getById(Number(id));
            res.status(200).json(categoria);
        } catch (error) {
            next(error);
        }
    }

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(CategoriaChatbotService);
            const { nombre } = req.body;
            // Ideally use DTO validation here or in middleware. Assuming middleware does validation if configured.
            // RolController didn't show explicit validation usage inside the method, possibly middleware handles it.
            const categoria = await service.create(nombre);
            res.status(201).json(categoria);
        } catch (error) {
            next(error);
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(CategoriaChatbotService);
            const { id } = req.params;
            const { nombre } = req.body;
            await service.update(Number(id), nombre);
            // Service returns void on update? RolService returned updated entity.
            // CategoriaChatbotService implementation returned void (based on repo).
            // Usually API returns the updated resource.
            // My CategoriaChatbotService.update returns Promise<void>.
            // I should fetch and return it, or just return 204 or 200 OK.
            // RolController returns 200 with entity.
            // I'll update Service to return entity if possible, or just fetch it here.
            // Use getById to fetch updated entity.
            const updatedCategoria = await service.getById(Number(id));
            res.status(200).json(updatedCategoria);
        } catch (error) {
            next(error);
        }
    }

    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const service = container.resolve(CategoriaChatbotService);
            const { id } = req.params;
            await service.delete(Number(id));
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
}
