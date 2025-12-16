import { injectable, inject } from 'tsyringe';
import { IPerfilRepository } from '../../domain/interfaces/IPerfilRepository';
import { Perfil } from '../../domain/entities/perfil.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreatePerfilDto, UpdatePerfilDto } from '../dtos/perfil.dto';

@injectable()
export class PerfilService {
    constructor(
        @inject('IPerfilRepository')
        private perfilRepository: IPerfilRepository
    ) { }

    async getAll(): Promise<Perfil[]> {
        return this.perfilRepository.findAll();
    }

    async getByCod(cod: string): Promise<Perfil> {
        const result = await this.perfilRepository.findByPk(cod);
        if (!result) {
            throw new AppError(`Perfil con código ${cod} no encontrado`, 404);
        }
        return result;
    }

    async create(dto: CreatePerfilDto): Promise<Perfil> {
        const perfil = Perfil.create(dto.cod, dto.descripcion);
        return this.perfilRepository.create(perfil);
    }

    async update(cod: string, dto: UpdatePerfilDto): Promise<Perfil> {
        const existing = await this.perfilRepository.findByPk(cod);
        if (!existing) {
            throw new AppError(`Perfil con código ${cod} no encontrado`, 404);
        }

        // Update fields - if description is not provided, keep existing
        const updatedDescripcion = dto.descripcion ?? existing.descripcion;

        const perfilToUpdate = Perfil.create(cod, updatedDescripcion);

        const result = await this.perfilRepository.update(perfilToUpdate);
        if (!result) {
            throw new AppError('Error actualizando Perfil', 500);
        }
        return result;
    }

    async delete(cod: string): Promise<void> {
        const existing = await this.perfilRepository.findByPk(cod);
        if (!existing) {
            throw new AppError(`Perfil con código ${cod} no encontrado`, 404);
        }
        await this.perfilRepository.delete(cod);
    }
}
