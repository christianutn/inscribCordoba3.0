import { IMedioInscripcionRepository } from '../../domain/interfaces/IMedioInscripcionRepository';
import { MedioInscripcion } from '../../domain/entities/medio-inscripcion.entity';
import { MedioInscripcionModel } from '../database/models/medio-inscripcion.model';
import { injectable } from 'tsyringe';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizeMedioInscripcionRepository implements IMedioInscripcionRepository {
    async findAll(): Promise<MedioInscripcion[]> {
        const medios = await MedioInscripcionModel.findAll();
        return medios.map((model) =>
            MedioInscripcion.create(model.cod, model.nombre, model.esVigente)
        );
    }

    async findByPk(cod: string): Promise<MedioInscripcion | null> {
        const model = await MedioInscripcionModel.findByPk(cod);
        if (!model) {
            return null;
        }
        return MedioInscripcion.create(model.cod, model.nombre, model.esVigente);
    }

    async create(medio: MedioInscripcion): Promise<MedioInscripcion> {
        const existing = await this.findByPk(medio.cod);
        if (existing) {
            throw new AppError(`El medio de inscripción con código ${medio.cod} ya existe`, 409);
        }
        const model = await MedioInscripcionModel.create({
            cod: medio.cod,
            nombre: medio.nombre,
            esVigente: medio.esVigente,
        });

        return MedioInscripcion.create(model.cod, model.nombre, model.esVigente);
    }

    async update(medio: MedioInscripcion): Promise<MedioInscripcion> {
        const model = await MedioInscripcionModel.findByPk(medio.cod);
        if (!model) {
            throw new AppError(`El medio de inscripción con código ${medio.cod} no existe`, 404);
        }
        const updatedModel = await model.update({
            nombre: medio.nombre,
            esVigente: medio.esVigente,
        });
        return MedioInscripcion.create(updatedModel.cod, updatedModel.nombre, updatedModel.esVigente);
    }
}
