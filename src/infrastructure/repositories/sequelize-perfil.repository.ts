import { injectable } from 'tsyringe';
import { IPerfilRepository } from '../../domain/interfaces/IPerfilRepository';
import { Perfil } from '../../domain/entities/perfil.entity';
import { PerfilModel } from '../database/models/perfil.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizePerfilRepository implements IPerfilRepository {
    async findAll(): Promise<Perfil[]> {
        const models = await PerfilModel.findAll();
        return models.map(model =>
            Perfil.create(model.cod, model.descripcion)
        );
    }

    async findByPk(cod: string): Promise<Perfil | null> {
        const model = await PerfilModel.findByPk(cod);
        if (!model) return null;
        return Perfil.create(model.cod, model.descripcion);
    }

    async create(perfil: Perfil): Promise<Perfil> {
        const existing = await this.findByPk(perfil.cod);
        if (existing) {
            throw new AppError(`El perfil con el código ${perfil.cod} ya existe`, 409);
        }
        const model = await PerfilModel.create({
            cod: perfil.cod,
            descripcion: perfil.descripcion
        });
        return Perfil.create(model.cod, model.descripcion);
    }

    async update(perfil: Perfil): Promise<Perfil | null> {
        const model = await PerfilModel.findByPk(perfil.cod);
        if (!model) {
            throw new AppError(`El perfil con el código ${perfil.cod} no existe`, 404);
        }
        await model.update({
            descripcion: perfil.descripcion
        });
        return Perfil.create(model.cod, model.descripcion);
    }

    async delete(cod: string): Promise<boolean> {
        const deletedCount = await PerfilModel.destroy({ where: { cod } });
        return deletedCount > 0;
    }
}
