import { injectable, inject } from 'tsyringe';
import { IAreaTematicaRepository } from '../../domain/interfaces/IAreaTematicaRepository';
import { AreaTematica } from '../../domain/entities/area-tematica.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateAreaTematicaDto, UpdateAreaTematicaDto } from '../dtos/area-tematica.dto';

@injectable()
export class AreaTematicaService {
    constructor(
        @inject('IAreaTematicaRepository')
        private repository: IAreaTematicaRepository
    ) { }

    async getAll(): Promise<AreaTematica[]> {
        return this.repository.findAll();
    }

    async getByCod(cod: string): Promise<AreaTematica> {
        const result = await this.repository.findByPk(cod);
        if (!result) {
            throw new AppError(`Area Tematica con código ${cod} no encontrado`, 404);
        }
        return result;
    }

    async create(dto: CreateAreaTematicaDto): Promise<AreaTematica> {
        const entity = AreaTematica.create(dto.cod, dto.descripcion);
        return this.repository.create(entity);
    }

    async update(cod: string, dto: UpdateAreaTematicaDto): Promise<AreaTematica> {
        const existing = await this.repository.findByPk(cod);
        if (!existing) {
            throw new AppError(`Area Tematica con código ${cod} no encontrado`, 404);
        }

        const updatedDescripcion = dto.descripcion ?? existing.descripcion;
        const entityToUpdate = AreaTematica.create(cod, updatedDescripcion);

        const result = await this.repository.update(entityToUpdate);
        if (!result) {
            throw new AppError('Error actualizando Area Tematica', 500);
        }
        return result;
    }

    async delete(cod: string): Promise<void> {
        const existing = await this.repository.findByPk(cod);
        if (!existing) {
            throw new AppError(`Area Tematica con código ${cod} no encontrado`, 404);
        }
        await this.repository.delete(cod);
    }
}
