import { injectable } from 'tsyringe';
import { IEstadoInstanciaRepository } from '../../domain/interfaces/IEstadoInstanciaRepository';
import { EstadoInstancia } from '../../domain/entities/estado-instancia.entity';
import { EstadoInstanciaModel } from '../database/models/estado-instancia.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeEstadoInstanciaRepository implements IEstadoInstanciaRepository {
    async findAll(): Promise<EstadoInstancia[]> {
        const models = await EstadoInstanciaModel.findAll();
        return models.map(this.toEntity);
    }

    async findByPk(cod: string): Promise<EstadoInstancia | null> {
        const model = await EstadoInstanciaModel.findByPk(cod);
        return model ? this.toEntity(model) : null;
    }

    async create(estado: EstadoInstancia): Promise<EstadoInstancia> {
        try {
            const model = await EstadoInstanciaModel.create({
                cod: estado.cod,
                descripcion: estado.descripcion,
            });
            return this.toEntity(model);
        } catch (error: any) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                throw new AppError('El estado de instancia ya existe', 409);
            }
            throw new AppError('Error al crear el estado de instancia', 500);
        }
    }

    async update(estado: EstadoInstancia): Promise<EstadoInstancia> {
        const [affectedCount] = await EstadoInstanciaModel.update(
            {
                descripcion: estado.descripcion,
            },
            {
                where: { cod: estado.cod },
            }
        );

        if (affectedCount === 0) {
            throw new AppError('El estado de instancia no existe', 404);
        }

        return estado;
    }

    private toEntity(model: EstadoInstanciaModel): EstadoInstancia {
        return EstadoInstancia.create(
            model.cod,
            model.descripcion ?? null
        );
    }
}
