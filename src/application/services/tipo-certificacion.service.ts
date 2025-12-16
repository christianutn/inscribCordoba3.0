import { injectable, inject } from 'tsyringe';
import { ITipoCertificacionRepository } from '../../domain/interfaces/ITipoCertificacionRepository';
import { TipoCertificacion } from '../../domain/entities/tipo-certificacion.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateTipoCertificacionDto, UpdateTipoCertificacionDto } from '../dtos/tipo-certificacion.dto';

@injectable()
export class TipoCertificacionService {
    constructor(
        @inject('ITipoCertificacionRepository')
        private repository: ITipoCertificacionRepository
    ) { }

    async getAll(): Promise<TipoCertificacion[]> {
        return this.repository.findAll();
    }

    async getByCod(cod: string): Promise<TipoCertificacion> {
        const result = await this.repository.findByPk(cod);
        if (!result) {
            throw new AppError(`Tipo Certificacion con código ${cod} no encontrado`, 404);
        }
        return result;
    }

    async create(dto: CreateTipoCertificacionDto): Promise<TipoCertificacion> {
        const entity = TipoCertificacion.create(dto.cod, dto.descripcion);
        return this.repository.create(entity);
    }

    async update(cod: string, dto: UpdateTipoCertificacionDto): Promise<TipoCertificacion> {
        const existing = await this.repository.findByPk(cod);
        if (!existing) {
            throw new AppError(`Tipo Certificacion con código ${cod} no encontrado`, 404);
        }

        const updatedDescripcion = dto.descripcion ?? existing.descripcion;
        const entityToUpdate = TipoCertificacion.create(cod, updatedDescripcion);

        const result = await this.repository.update(entityToUpdate);
        if (!result) {
            throw new AppError('Error actualizando Tipo Certificacion', 500);
        }
        return result;
    }

    async delete(cod: string): Promise<void> {
        const existing = await this.repository.findByPk(cod);
        if (!existing) {
            throw new AppError(`Tipo Certificacion con código ${cod} no encontrado`, 404);
        }
        await this.repository.delete(cod);
    }
}
