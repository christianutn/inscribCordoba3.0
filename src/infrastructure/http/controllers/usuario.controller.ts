import { Request, Response } from 'express';
import { container } from 'tsyringe';
import { plainToInstance } from 'class-transformer';
import { UsuarioService } from '../../../application/services/usuario.service';

import { UsuarioResponseDto } from '../../../application/dtos/usuario/UsuarioResponseDto';

export class UsuarioController {
    /**
     * Creates a new usuario.
     * @param req Request object
     * @param res Response object
     */
    static async create(req: Request, res: Response): Promise<void> {
        // inject dependencies
        const usuarioService = container.resolve(UsuarioService);

        const usuario = await usuarioService.create(req.body);

        const response = plainToInstance(UsuarioResponseDto, usuario, {
            excludeExtraneousValues: true,
        });

        res.status(201).json(response);
    }

    static async getAll(req: Request, res: Response): Promise<void> {
        const usuarioService = container.resolve(UsuarioService);
        const usuarios = await usuarioService.getAll();
        const response = plainToInstance(UsuarioResponseDto, usuarios, {
            excludeExtraneousValues: true,
        });
        res.status(200).json(response);
    }
}
