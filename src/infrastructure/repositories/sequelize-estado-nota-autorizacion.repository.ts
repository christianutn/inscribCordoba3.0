import { injectable } from 'tsyringe';
import { IEstadoNotaAutorizacionRepository } from '../../domain/interfaces/IEstadoNotaAutorizacionRepository';
import { EstadoNotaAutorizacion } from '../../domain/entities/estado-nota-autorizacion.entity';
import { EstadoNotaAutorizacionModel } from '../database/models/estado-nota-autorizacion.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeEstadoNotaAutorizacionRepository implements IEstadoNotaAutorizacionRepository {
    async findAll(): Promise<EstadoNotaAutorizacion[]> {
        const models = await EstadoNotaAutorizacionModel.findAll();
        return models.map(this.toEntity);
    }

    async findByPk(cod: string): Promise<EstadoNotaAutorizacion | null> {
        const model = await EstadoNotaAutorizacionModel.findByPk(cod);
        return model ? this.toEntity(model) : null;
    }

    async create(estado: EstadoNotaAutorizacion): Promise<EstadoNotaAutorizacion> {
        try {
            const model = await EstadoNotaAutorizacionModel.create({
                cod: estado.cod,
                nombre: estado.nombre,
            });
            return this.toEntity(model);
        } catch (error: any) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                throw new AppError('El estado de nota ya existe', 409);
            }
            throw new AppError('Error al crear el estado de nota', 500);
        }
    }

    async update(estado: EstadoNotaAutorizacion): Promise<EstadoNotaAutorizacion> {
        const [affectedCount] = await EstadoNotaAutorizacionModel.update(
            {
                nombre: estado.nombre,
            },
            {
                where: { cod: estado.cod },
            }
        );

        if (affectedCount === 0) {
            throw new AppError('El estado de nota no existe', 404);
        }

        return estado;
    }

    private toEntity(model: EstadoNotaAutorizacionModel): EstadoNotaAutorizacion {
        return EstadoNotaAutorizacion.create(
            model.cod,
            model.nombre
        );
    }
}
