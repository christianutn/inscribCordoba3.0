import { injectable } from 'tsyringe';
import { IAreaTematicaRepository } from '../../domain/interfaces/IAreaTematicaRepository';
import { AreaTematica } from '../../domain/entities/area-tematica.entity';
import { AreaTematicaModel } from '../database/models/area-tematica.model';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeAreaTematicaRepository implements IAreaTematicaRepository {
    async findAll(): Promise<AreaTematica[]> {
        const models = await AreaTematicaModel.findAll();
        return models.map(model =>
            AreaTematica.create(model.cod, model.descripcion)
        );
    }

    async findByPk(cod: string): Promise<AreaTematica | null> {
        const model = await AreaTematicaModel.findByPk(cod);
        if (!model) return null;
        return AreaTematica.create(model.cod, model.descripcion);
    }

    async create(areaTematica: AreaTematica): Promise<AreaTematica> {
        const existing = await this.findByPk(areaTematica.cod);
        if (existing) {
            throw new AppError(`El área temática con el código ${areaTematica.cod} ya existe`, 409);
        }
        const model = await AreaTematicaModel.create({
            cod: areaTematica.cod,
            descripcion: areaTematica.descripcion
        });
        return AreaTematica.create(model.cod, model.descripcion);
    }

    async update(areaTematica: AreaTematica): Promise<AreaTematica | null> {
        const model = await AreaTematicaModel.findByPk(areaTematica.cod);
        if (!model) {
            throw new AppError(`El área temática con el código ${areaTematica.cod} no existe`, 404);
        }
        await model.update({
            descripcion: areaTematica.descripcion
        });
        return AreaTematica.create(model.cod, model.descripcion);
    }

    async delete(cod: string): Promise<boolean> {
        const deletedCount = await AreaTematicaModel.destroy({ where: { cod } });
        return deletedCount > 0;
    }
}
