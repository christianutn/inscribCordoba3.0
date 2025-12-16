import { IRolRepository } from '../../domain/interfaces/IRolRepository';
import { Rol } from '../../domain/entities/rol.entity';
import { RolModel } from '../database/models/rol.model';
import { injectable } from 'tsyringe';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeRolRepository implements IRolRepository {
    async findAll(): Promise<Rol[]> {
        const roles = await RolModel.findAll();
        return roles.map((model) =>
            Rol.create(model.cod, model.nombre)
        );
    }

    async findByPk(cod: string): Promise<Rol | null> {
        const model = await RolModel.findByPk(cod);
        if (!model) {
            return null;
        }
        return Rol.create(model.cod, model.nombre);
    }

    async create(rol: Rol): Promise<Rol> {
        const existingRol = await this.findByPk(rol.cod);
        if (existingRol) {
            throw new AppError(`El rol con el código ${rol.cod} ya existe`, 409);
        }
        const model = await RolModel.create({
            cod: rol.cod,
            nombre: rol.nombre,
        });

        return Rol.create(model.cod, model.nombre);
    }

    async update(rol: Rol): Promise<Rol> {
        const model = await RolModel.findByPk(rol.cod);
        if (!model) {
            throw new AppError(`El rol con el código ${rol.cod} no existe`, 404);
        }
        const updatedModel = await model.update({
            nombre: rol.nombre,
        });
        return Rol.create(updatedModel.cod, updatedModel.nombre);
    }
}
