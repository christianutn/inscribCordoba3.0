import { IAreaRepository } from '../../domain/interfaces/IAreaRepository';
import { Area } from '../../domain/entities/area.entity';
import { AreaModel } from '../database/models/area.model';
import { injectable } from 'tsyringe';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeAreaRepository implements IAreaRepository {
    async findAll(): Promise<Area[]> {
        const areas = await AreaModel.findAll();
        return areas.map((model) =>
            Area.create(model.cod, model.nombre, model.ministerio, model.esVigente)
        );
    }

    async findByCod(cod: string): Promise<Area | null> {
        const model = await AreaModel.findByPk(cod);
        if (!model) {
            return null;
        }
        return Area.create(model.cod, model.nombre, model.ministerio, model.esVigente);
    }

    async create(area: Area): Promise<Area> {
        const existingArea = await this.findByCod(area.cod);
        if (existingArea) {
            throw new AppError(`El area con el código ${area.cod} ya existe`, 409);
        }
        const model = await AreaModel.create({
            cod: area.cod,
            nombre: area.nombre,
            ministerio: area.ministerio,
            esVigente: area.esVigente,
        });

        return Area.create(model.cod, model.nombre, model.ministerio, model.esVigente);
    }

    async update(area: Area): Promise<Area> {
        const model = await AreaModel.findByPk(area.cod);
        if (!model) {
            throw new AppError(`El area con el código ${area.cod} no existe`, 404);
        }
        const updatedModel = await model.update({
            nombre: area.nombre,
            ministerio: area.ministerio,
            esVigente: area.esVigente,
        });
        return Area.create(updatedModel.cod, updatedModel.nombre, updatedModel.ministerio, updatedModel.esVigente);
    }
}
