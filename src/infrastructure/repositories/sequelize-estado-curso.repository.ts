import { injectable } from 'tsyringe';
import { IEstadoCursoRepository } from '../../domain/interfaces/IEstadoCursoRepository';
import { EstadoCurso } from '../../domain/entities/estado-curso.entity';
import { EstadoCursoModel } from '../database/models/estado-curso.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeEstadoCursoRepository implements IEstadoCursoRepository {
    async findAll(): Promise<EstadoCurso[]> {
        const models = await EstadoCursoModel.findAll();
        return models.map(this.toEntity);
    }

    async findByPk(codigo: string): Promise<EstadoCurso | null> {
        const model = await EstadoCursoModel.findByPk(codigo);
        return model ? this.toEntity(model) : null;
    }

    async create(estado: EstadoCurso): Promise<EstadoCurso> {
        try {
            const model = await EstadoCursoModel.create({
                codigo: estado.codigo,
                descripcion: estado.descripcion,
            });
            return this.toEntity(model);
        } catch (error: any) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                throw new AppError('El estado de curso ya existe', 409);
            }
            throw new AppError('Error al crear el estado de curso', 500);
        }
    }

    async update(estado: EstadoCurso): Promise<EstadoCurso> {
        const [affectedCount] = await EstadoCursoModel.update(
            {
                descripcion: estado.descripcion,
            },
            {
                where: { codigo: estado.codigo },
            }
        );

        if (affectedCount === 0) {
            throw new AppError('El estado de curso no existe', 404);
        }

        return estado;
    }

    private toEntity(model: EstadoCursoModel): EstadoCurso {
        return EstadoCurso.create(
            model.codigo,
            model.descripcion
        );
    }
}
