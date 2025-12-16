import { injectable } from 'tsyringe';
import { ITipoCapacitacionRepository } from '../../domain/interfaces/ITipoCapacitacionRepository';
import { TipoCapacitacion } from '../../domain/entities/tipo-capacitacion.entity';
import { TipoCapacitacionModel } from '../database/models/tipo-capacitacion.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeTipoCapacitacionRepository implements ITipoCapacitacionRepository {
    async findAll(): Promise<TipoCapacitacion[]> {
        const models = await TipoCapacitacionModel.findAll();
        return models.map(this.toEntity);
    }

    async findByPk(cod: string): Promise<TipoCapacitacion | null> {
        const model = await TipoCapacitacionModel.findByPk(cod);
        return model ? this.toEntity(model) : null;
    }

    async create(tipo: TipoCapacitacion): Promise<TipoCapacitacion> {
        try {
            const model = await TipoCapacitacionModel.create({
                cod: tipo.cod,
                nombre: tipo.nombre,
                esVigente: tipo.esVigente,
            });
            return this.toEntity(model);
        } catch (error: any) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                throw new AppError('El tipo de capacitación ya existe', 409);
            }
            throw new AppError('Error al crear el tipo de capacitación', 500);
        }
    }

    async update(tipo: TipoCapacitacion): Promise<TipoCapacitacion> {
        const [affectedCount] = await TipoCapacitacionModel.update(
            {
                nombre: tipo.nombre,
                esVigente: tipo.esVigente,
            },
            {
                where: { cod: tipo.cod },
            }
        );

        if (affectedCount === 0) {
            throw new AppError('El tipo de capacitación no existe', 404);
        }

        return tipo;
    }

    private toEntity(model: TipoCapacitacionModel): TipoCapacitacion {
        return TipoCapacitacion.create(
            model.cod,
            model.nombre,
            model.esVigente ?? null
        );
    }
}
