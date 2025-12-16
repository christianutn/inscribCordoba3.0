import { Request, Response } from 'express';
import { autoInjectable } from 'tsyringe';
import { DepartamentoService } from '../../../application/services/departamento.service';
import { CreateDepartamentoDto, UpdateDepartamentoDto } from '../../../application/dtos/departamento.dto';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { AppError } from '../../../domain/errors/AppError';

@autoInjectable()
export class DepartamentoController {
    constructor(private service: DepartamentoService) { }

    async getAll(req: Request, res: Response) {
        const result = await this.service.getAll();
        res.json(result);
    }

    async getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        const result = await this.service.getById(id);
        res.json(result);
    }

    async create(req: Request, res: Response) {
        const dto = plainToInstance(CreateDepartamentoDto, req.body);
        const errors = await validate(dto);

        if (errors.length > 0) {
            const messages = errors.map(error => Object.values(error.constraints || {})).flat();
            throw new AppError(messages.join(', '), 400);
        }

        const result = await this.service.create(dto);
        res.status(201).json(result);
    }

    async update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const dto = plainToInstance(UpdateDepartamentoDto, req.body);
        const errors = await validate(dto);

        if (errors.length > 0) {
            const messages = errors.map(error => Object.values(error.constraints || {})).flat();
            throw new AppError(messages.join(', '), 400);
        }

        const result = await this.service.update(id, dto);
        res.json(result);
    }

    async delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        await this.service.delete(id);
        res.status(204).send();
    }
}
