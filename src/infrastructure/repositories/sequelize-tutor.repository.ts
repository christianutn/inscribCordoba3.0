import { injectable } from 'tsyringe';
import { ITutorRepository } from '../../domain/interfaces/ITutorRepository';
import { Tutor } from '../../domain/entities/tutor.entity';
import { TutorModel } from '../database/models/tutor.model';
import { PersonaModel } from '../database/models/persona.model';
import { AreaModel } from '../database/models/area.model';
import { Persona } from '../../domain/entities/persona.entity';
import { Area } from '../../domain/entities/area.entity';

@injectable()
export class SequelizeTutorRepository implements ITutorRepository {
    async findByCuil(cuil: string): Promise<Tutor | null> {
        const model = await TutorModel.findByPk(cuil, {
            include: [
                { model: PersonaModel, as: 'Persona' },
                { model: AreaModel, as: 'Area' },
            ],
        });
        return model ? this.toDomain(model) : null;
    }

    async findAll(): Promise<Tutor[]> {
        const models = await TutorModel.findAll({
            include: [
                { model: PersonaModel, as: 'Persona' },
                { model: AreaModel, as: 'Area' },
            ],
        });
        return models.map((model) => this.toDomain(model));
    }

    async create(tutor: Tutor): Promise<Tutor> {
        // Map Domain to Model
        // Note: Persona and Area are assumed to exist. validation happens in Service.
        await TutorModel.create({
            cuil: tutor.persona.cuil,
            area: tutor.area.cod,
            esReferente: tutor.esReferente ? '1' : '0', // Converting boolean to char(1)
        });

        return tutor; // Return same domain instance
    }

    async update(tutor: Tutor): Promise<Tutor> {
        await TutorModel.update(
            {
                area: tutor.area.cod,
                esReferente: tutor.esReferente ? '1' : '0',
            },
            {
                where: { cuil: tutor.persona.cuil },
            }
        );
        return tutor;
    }

    private toDomain(model: TutorModel): Tutor {
        // Map nested PersonaModel to Persona Entity
        // We assume included models are present due to eager loading.
        // Using '!' because we trust the 'include' in query.
        const personaModel = model.Persona!;
        const personaEntity = Persona.create(
            personaModel.cuil,
            personaModel.nombre,
            personaModel.apellido,
            personaModel.mail,
            personaModel.celular
        );

        // Map nested AreaModel to Area Entity
        const areaModel = model.Area!;
        const areaEntity = Area.create(
            areaModel.cod,
            areaModel.nombre,
            areaModel.ministerio,
            areaModel.esVigente // Model types it as boolean | null
        );

        return new Tutor(personaEntity, areaEntity, model.esReferente === '1');
    }
}
