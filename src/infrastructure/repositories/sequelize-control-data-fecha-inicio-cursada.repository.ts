import { injectable } from 'tsyringe';
import { IControlDataFechaInicioCursadaRepository } from '../../domain/interfaces/IControlDataFechaInicioCursadaRepository';
import { ControlDataFechaInicioCursada } from '../../domain/entities/control-data-fecha-inicio-cursada.entity';
import { ControlDataFechaInicioCursadaModel } from '../database/models/control-data-fecha-inicio-cursada.model';

@injectable()
export class SequelizeControlDataFechaInicioCursadaRepository
    implements IControlDataFechaInicioCursadaRepository {
    async getAll(): Promise<ControlDataFechaInicioCursada[]> {
        const models = await ControlDataFechaInicioCursadaModel.findAll();
        return models.map((model) => this.toDomain(model));
    }

    async getById(id: number): Promise<ControlDataFechaInicioCursada | null> {
        const model = await ControlDataFechaInicioCursadaModel.findByPk(id);
        if (!model) return null;
        return this.toDomain(model);
    }

    async create(
        data: ControlDataFechaInicioCursada
    ): Promise<ControlDataFechaInicioCursada> {
        const model = await ControlDataFechaInicioCursadaModel.create({
            id: data.id,
            maximoCursosXMes: data.maximoCursosXMes,
            maximoCuposXMes: data.maximoCuposXMes,
            maximoCuposXDia: data.maximoCuposXDia,
            mesBloqueado: data.mesBloqueado,
            maximoCursosXDia: data.maximoCursosXDia,
            maximoAcumulado: data.maximoAcumulado,
        });
        return this.toDomain(model);
    }

    async update(data: ControlDataFechaInicioCursada): Promise<void> {
        await ControlDataFechaInicioCursadaModel.update(
            {
                maximoCursosXMes: data.maximoCursosXMes,
                maximoCuposXMes: data.maximoCuposXMes,
                maximoCuposXDia: data.maximoCuposXDia,
                mesBloqueado: data.mesBloqueado,
                maximoCursosXDia: data.maximoCursosXDia,
                maximoAcumulado: data.maximoAcumulado,
            },
            {
                where: { id: data.id },
            }
        );
    }

    private toDomain(
        model: ControlDataFechaInicioCursadaModel
    ): ControlDataFechaInicioCursada {
        return ControlDataFechaInicioCursada.create(
            model.id,
            model.maximoCursosXMes,
            model.maximoCuposXMes,
            model.maximoCuposXDia,
            model.mesBloqueado,
            model.maximoCursosXDia,
            model.maximoAcumulado
        );
    }
}
