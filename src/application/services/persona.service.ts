import { injectable, inject } from 'tsyringe';
import { IPersonaRepository } from '../../domain/interfaces/IPersonaRepository';
import { Persona } from '../../domain/entities/persona.entity';
import { AppError } from '../../domain/errors/AppError';

@injectable()
/**
 * Service for handling Persona-related business logic.
 */
export class PersonaService {
    /**
     * Creates an instance of PersonaService.
     * @param personaRepository The repository for Persona data access.
     */
    constructor(
        @inject('IPersonaRepository') private personaRepository: IPersonaRepository
    ) { }

    /**
     * Retrieves all Personas.
     * @returns A promise that resolves to an array of Persona entities.
     */
    async getAll(): Promise<Persona[]> {
        return this.personaRepository.findAll();
    }

    /**
     * Finds a Persona by its CUIL.
     * @param cuil The unique CUIL of the Persona.
     * @returns A promise that resolves to the Persona entity.
     * @throws AppError if the Persona is not found.
     */
    async getByCuil(cuil: string): Promise<Persona> {
        const persona = await this.personaRepository.findByPk(cuil);
        if (!persona) {
            throw new AppError(`Persona con CUIL ${cuil} no encontrada`, 404);
        }
        return persona;
    }

    /**
     * Creates a new Persona.
     * @param cuil Unique CUIL of the Persona.
     * @param nombre First name of the Persona.
     * @param apellido Last name of the Persona.
     * @param mail Email address of the Persona.
     * @param celular Cellphone number of the Persona.
     * @returns A promise that resolves to the created Persona entity.
     * @throws AppError if a Persona with the same CUIL or Email already exists.
     */
    async create(cuil: string, nombre: string, apellido: string, mail: string | null, celular: string | null): Promise<Persona> {
        const existingPersona = await this.personaRepository.findByPk(cuil);
        if (existingPersona) {
            throw new AppError(`La persona con CUIL ${cuil} ya existe`, 409);
        }

        const existingMail = await this.personaRepository.findByMail(mail || '');
        if (existingMail) {
            throw new AppError(`La persona con mail ${mail} ya existe`, 409);
        }

        const newPersona = Persona.create(cuil, nombre, apellido, mail, celular);
        return this.personaRepository.create(newPersona);
    }

    /**
     * Updates an existing Persona.
     * @param cuil Unique CUIL of the Persona to update.
     * @param nombre Updated first name.
     * @param apellido Updated last name.
     * @param mail Updated email address.
     * @param celular Updated cellphone number.
     * @returns A promise that resolves to the updated Persona entity.
     * @throws AppError if the Persona does not exist.
     */
    async update(cuil: string, nombre: string, apellido: string, mail: string | null, celular: string | null): Promise<Persona> {
        const existingPersona = await this.personaRepository.findByPk(cuil);
        if (!existingPersona) {
            throw new AppError(`La persona con CUIL ${cuil} no existe`, 404);
        }

        const updatedPersona = Persona.create(cuil, nombre, apellido, mail, celular);
        return this.personaRepository.update(updatedPersona);
    }
}
