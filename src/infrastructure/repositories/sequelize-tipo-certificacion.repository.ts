import { injectable } from 'tsyringe';
import { ITipoCertificacionRepository } from '../../domain/interfaces/ITipoCertificacionRepository';
import { TipoCertificacion } from '../../domain/entities/tipo-certificacion.entity';
import { TipoCertificacionModel } from '../database/models/tipo-certificacion.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeTipoCertificacionRepository implements ITipoCertificacionRepository {
    async findAll(): Promise<TipoCertificacion[]> {
        const models = await TipoCertificacionModel.findAll();
        return models.map(model =>
            TipoCertificacion.create(model.cod, model.descripcion)
        );
    }

    async findByPk(cod: string): Promise<TipoCertificacion | null> {
        const model = await TipoCertificacionModel.findByPk(cod);
        if (!model) return null;
        return TipoCertificacion.create(model.cod, model.descripcion);
    }

    async create(tipoCertificacion: TipoCertificacion): Promise<TipoCertificacion> {
        const existing = await this.findByPk(tipoCertificacion.cod);
        if (existing) {
            throw new AppError(`El tipo de certificación con el código ${tipoCertificacion.cod} ya existe`, 409);
        }
        const model = await TipoCertificacionModel.create({
            cod: tipoCertificacion.cod,
            descripcion: tipoCertificacion.descripcion
        });
        return TipoCertificacion.create(model.cod, model.descripcion);
    }

    async update(tipoCertificacion: TipoCertificacion): Promise<TipoCertificacion | null> {
        const model = await TipoCertificacionModel.findByPk(tipoCertificacion.cod);
        if (!model) {
            throw new AppError(`El tipo de certificación con el código ${tipoCertificacion.cod} no existe`, 404);
        }
        await model.update({
            descripcion: tipoCertificacion.descripcion
        });
        return TipoCertificacion.create(model.cod, model.descripcion);
    }

    async delete(cod: string): Promise<boolean> {
        const deletedCount = await TipoCertificacionModel.destroy({ where: { cod } });
        return deletedCount > 0;
    }
}
