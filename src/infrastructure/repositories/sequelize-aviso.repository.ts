import { IAvisoRepository } from '../../domain/interfaces/IAvisoRepository';
import { Aviso } from '../../domain/entities/aviso.entity';
import { AvisoModel } from '../database/models/aviso.model';
import { injectable } from 'tsyringe';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeAvisoRepository implements IAvisoRepository {
    async findAll(): Promise<Aviso[]> {
        const models = await AvisoModel.findAll();
        return models.map((model) =>
            Aviso.create(
                model.id,
                model.titulo,
                model.contenido,
                model.icono,
                model.visible,
                model.created_at
            )
        );
    }

    async findById(id: number): Promise<Aviso | null> {
        const model = await AvisoModel.findByPk(id);
        if (!model) {
            return null;
        }
        return Aviso.create(
            model.id,
            model.titulo,
            model.contenido,
            model.icono,
            model.visible,
            model.created_at
        );
    }

    async create(aviso: Aviso): Promise<Aviso> {
        const model = await AvisoModel.create({
            titulo: aviso.titulo,
            contenido: aviso.contenido,
            icono: aviso.icono,
            visible: aviso.visible,
        });

        // Fetch again to get created_at if needed or just use current date if trusted
        // Usually creation returns defaults correctly in Sequelize instance

        return Aviso.create(
            model.id,
            model.titulo,
            model.contenido,
            model.icono,
            model.visible,
            model.created_at
        );
    }

    async update(aviso: Aviso): Promise<void> {
        const model = await AvisoModel.findByPk(aviso.id);
        if (!model) {
            throw new AppError(`El aviso con el id ${aviso.id} no existe`, 404);
        }
        await model.update({
            titulo: aviso.titulo,
            contenido: aviso.contenido,
            icono: aviso.icono,
            visible: aviso.visible,
        });
    }

    async delete(id: number): Promise<void> {
        const model = await AvisoModel.findByPk(id);
        if (!model) {
            throw new AppError(`El aviso con el id ${id} no existe`, 404);
        }
        await model.destroy();
    }
}
