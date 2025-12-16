import { injectable } from 'tsyringe';
import { IPlataformaDictadoRepository } from '../../domain/interfaces/IPlataformaDictadoRepository';
import { PlataformaDictado } from '../../domain/entities/plataforma-dictado.entity';
import { PlataformaDictadoModel } from '../database/models/plataforma-dictado.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizePlataformaDictadoRepository implements IPlataformaDictadoRepository {
    async findAll(): Promise<PlataformaDictado[]> {
        const models = await PlataformaDictadoModel.findAll();
        return models.map(this.toEntity);
    }

    async findByPk(cod: string): Promise<PlataformaDictado | null> {
        const model = await PlataformaDictadoModel.findByPk(cod);
        return model ? this.toEntity(model) : null;
    }

    async create(plataforma: PlataformaDictado): Promise<PlataformaDictado> {
        try {
            const model = await PlataformaDictadoModel.create({
                cod: plataforma.cod,
                nombre: plataforma.nombre,
                esVigente: plataforma.esVigente,
            });
            return this.toEntity(model);
        } catch (error: any) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                throw new AppError('La plataforma de dictado ya existe', 409);
            }
            throw new AppError('Error al crear la plataforma de dictado', 500);
        }
    }

    async update(plataforma: PlataformaDictado): Promise<PlataformaDictado> {
        const [affectedCount] = await PlataformaDictadoModel.update(
            {
                nombre: plataforma.nombre,
                esVigente: plataforma.esVigente,
            },
            {
                where: { cod: plataforma.cod },
            }
        );

        if (affectedCount === 0) {
            throw new AppError('La plataforma de dictado no existe', 404);
        }

        return plataforma;
    }

    private toEntity(model: PlataformaDictadoModel): PlataformaDictado {
        return PlataformaDictado.create(
            model.cod,
            model.nombre,
            model.esVigente ?? null
        );
    }
}
