import { IMinisterioRepository } from '../../domain/interfaces/IMinisterioRepository';
import { Ministerio } from '../../domain/entities/ministerio.entity';
import { MinisterioModel } from '../database/models/ministerio.model';
import { injectable } from 'tsyringe';
import { AreaModel } from '../database/models/area.model';
import { Area } from '../../domain/entities/area.entity';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeMinisterioRepository implements IMinisterioRepository {
    async findAll(): Promise<Ministerio[]> {
        const ministerios = await MinisterioModel.findAll({
            include: [
                {
                    model: AreaModel,
                    as: 'Areas',
                },
            ],
        });

        return ministerios.map((model) =>
            Ministerio.create(
                model.cod,
                model.nombre,
                model.esVigente,
                (model as MinisterioModel & { Areas: AreaModel[] }).Areas.map((area) =>
                    Area.create(area.cod, area.nombre, area.ministerio, area.esVigente)
                )
            )
        );
    }

    async create(ministerio: Ministerio): Promise<Ministerio> {

        const existingMinisterio = await this.findByPk(ministerio.cod);
        if (existingMinisterio) {
            throw new AppError(`El ministerio con el código ${ministerio.cod} ya existe`, 409);
        }
        const model = await MinisterioModel.create({
            cod: ministerio.cod,
            nombre: ministerio.nombre,
            esVigente: ministerio.esVigente,
        });

        // Since we just created it, it has no areas yet
        return Ministerio.create(model.cod, model.nombre, model.esVigente, []);
    }

    async findByPk(cod: string): Promise<Ministerio | null> {
        const model = await MinisterioModel.findByPk(cod);
        if (!model) {
            return null;
        }
        return Ministerio.create(model.cod, model.nombre, model.esVigente, []);
    }

    async update(ministerio: Ministerio): Promise<Ministerio> {
        const model = await MinisterioModel.findByPk(ministerio.cod);
        if (!model) {
            throw new AppError(`El ministerio con el código ${ministerio.cod} no existe`, 404);
        }
        const updatedModel = await model.update({
            nombre: ministerio.nombre,
            esVigente: ministerio.esVigente,
        });
        return Ministerio.create(updatedModel.cod, updatedModel.nombre, updatedModel.esVigente, []);
    }
}
