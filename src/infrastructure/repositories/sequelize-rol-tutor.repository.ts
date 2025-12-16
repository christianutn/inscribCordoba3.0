import { injectable } from 'tsyringe';
import { IRolTutorRepository } from '../../domain/interfaces/IRolTutorRepository';
import { RolTutor } from '../../domain/entities/rol-tutor.entity';
import { RolTutorModel } from '../database/models/rol-tutor.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeRolTutorRepository implements IRolTutorRepository {
    async findAll(): Promise<RolTutor[]> {
        const models = await RolTutorModel.findAll();
        return models.map(this.toEntity);
    }

    async findByPk(cod: string): Promise<RolTutor | null> {
        const model = await RolTutorModel.findByPk(cod);
        return model ? this.toEntity(model) : null;
    }

    async create(rol: RolTutor): Promise<RolTutor> {
        try {
            const model = await RolTutorModel.create({
                cod: rol.cod,
                nombre: rol.nombre,
            });
            return this.toEntity(model);
        } catch (error: any) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                throw new AppError('El rol de tutor ya existe', 409);
            }
            throw new AppError('Error al crear el rol de tutor', 500);
        }
    }

    async update(rol: RolTutor): Promise<RolTutor> {
        const [affectedCount] = await RolTutorModel.update(
            {
                nombre: rol.nombre,
            },
            {
                where: { cod: rol.cod },
            }
        );

        if (affectedCount === 0) {
            throw new AppError('El rol de tutor no existe', 404);
        }

        return rol;
    }

    private toEntity(model: RolTutorModel): RolTutor {
        return RolTutor.create(
            model.cod,
            model.nombre ?? null
        );
    }
}
