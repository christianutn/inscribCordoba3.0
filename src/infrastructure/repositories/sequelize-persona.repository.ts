import { IPersonaRepository } from '../../domain/interfaces/IPersonaRepository';
import { Persona } from '../../domain/entities/persona.entity';
import { PersonaModel } from '../database/models/persona.model';
import { injectable } from 'tsyringe';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class SequelizePersonaRepository implements IPersonaRepository {
    async findAll(): Promise<Persona[]> {
        const personas = await PersonaModel.findAll();
        return personas.map((model) =>
            Persona.create(model.cuil, model.nombre, model.apellido, model.mail, model.celular)
        );
    }

    async findByPk(cuil: string): Promise<Persona | null> {
        const model = await PersonaModel.findByPk(cuil);
        if (!model) {
            return null;
        }
        return Persona.create(model.cuil, model.nombre, model.apellido, model.mail, model.celular);
    }

    async findByMail(mail: string): Promise<Persona | null> {
        const model = await PersonaModel.findOne({ where: { mail } });
        if (!model) {
            return null;
        }
        return Persona.create(model.cuil, model.nombre, model.apellido, model.mail, model.celular);
    }

    async create(persona: Persona): Promise<Persona> {
        const existingPersona = await this.findByPk(persona.cuil);
        if (existingPersona) {
            throw new AppError(`La persona con el CUIL ${persona.cuil} ya existe`, 409);
        }
        const model = await PersonaModel.create({
            cuil: persona.cuil,
            nombre: persona.nombre,
            apellido: persona.apellido,
            mail: persona.mail,
            celular: persona.celular,
        });

        return Persona.create(model.cuil, model.nombre, model.apellido, model.mail, model.celular);
    }

    async update(persona: Persona): Promise<Persona> {
        const model = await PersonaModel.findByPk(persona.cuil);
        if (!model) {
            throw new AppError(`La persona con el CUIL ${persona.cuil} no existe`, 404);
        }
        const updatedModel = await model.update({
            nombre: persona.nombre,
            apellido: persona.apellido,
            mail: persona.mail,
            celular: persona.celular,
        });
        return Persona.create(updatedModel.cuil, updatedModel.nombre, updatedModel.apellido, updatedModel.mail, updatedModel.celular);
    }
}
