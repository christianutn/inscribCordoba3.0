import { ICategoriaChatbotRepository } from '../../domain/interfaces/ICategoriaChatbotRepository';
import { CategoriaChatbot } from '../../domain/entities/categoria-chatbot.entity';
import { CategoriaChatbotModel } from '../database/models/categoria-chatbot.model';
import { injectable } from 'tsyringe';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeCategoriaChatbotRepository implements ICategoriaChatbotRepository {
    async findAll(): Promise<CategoriaChatbot[]> {
        const models = await CategoriaChatbotModel.findAll();
        return models.map((model) =>
            CategoriaChatbot.create(model.id, model.nombre)
        );
    }

    async findById(id: number): Promise<CategoriaChatbot | null> {
        const model = await CategoriaChatbotModel.findByPk(id);
        if (!model) {
            return null;
        }
        return CategoriaChatbot.create(model.id, model.nombre);
    }

    async findByNombre(nombre: string): Promise<CategoriaChatbot | null> {
        const model = await CategoriaChatbotModel.findOne({ where: { nombre } });
        if (!model) {
            return null;
        }
        return CategoriaChatbot.create(model.id, model.nombre);
    }

    async create(categoria: CategoriaChatbot): Promise<CategoriaChatbot> {
        const model = await CategoriaChatbotModel.create({
            nombre: categoria.nombre,
        });

        return CategoriaChatbot.create(model.id, model.nombre);
    }

    async update(categoria: CategoriaChatbot): Promise<void> {
        const model = await CategoriaChatbotModel.findByPk(categoria.id);
        if (!model) {
            throw new AppError(`La categoría con el id ${categoria.id} no existe`, 404);
        }
        await model.update({
            nombre: categoria.nombre,
        });
    }

    async delete(id: number): Promise<void> {
        const model = await CategoriaChatbotModel.findByPk(id);
        if (!model) {
            throw new AppError(`La categoría con el id ${id} no existe`, 404);
        }
        await model.destroy();
    }
}
