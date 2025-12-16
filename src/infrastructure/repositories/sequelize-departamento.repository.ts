import { injectable } from 'tsyringe';
import { IDepartamentoRepository } from '../../domain/interfaces/IDepartamentoRepository';
import { Departamento } from '../../domain/entities/departamento.entity';
import { DepartamentoModel } from '../database/models/departamento.model';

@injectable()
export class SequelizeDepartamentoRepository implements IDepartamentoRepository {
    async getAll(): Promise<Departamento[]> {
        const models = await DepartamentoModel.findAll();
        return models.map(model => this.toEntity(model));
    }

    async getById(id: number): Promise<Departamento | null> {
        const model = await DepartamentoModel.findByPk(id);
        if (!model) return null;
        return this.toEntity(model);
    }

    async create(data: Partial<Departamento>): Promise<Departamento> {
        const model = await DepartamentoModel.create(data);
        return this.toEntity(model);
    }

    async update(id: number, data: Partial<Departamento>): Promise<Departamento | null> {
        const model = await DepartamentoModel.findByPk(id);
        if (!model) return null;
        await model.update(data);
        return this.toEntity(model);
    }

    async delete(id: number): Promise<boolean> {
        const deletedCount = await DepartamentoModel.destroy({ where: { id } });
        return deletedCount > 0;
    }

    private toEntity(model: DepartamentoModel): Departamento {
        return Departamento.create(
            model.id,
            model.nombre
        );
    }
}
