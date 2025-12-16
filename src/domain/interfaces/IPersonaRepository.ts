import { Persona } from '../entities/persona.entity';

/**
 * Repository interface for Persona entity.
 * Defines the contract for accessing Persona data.
 */
export interface IPersonaRepository {
    /**
     * Retrieves all Personas.
     * @returns A promise that resolves to an array of Persona entities.
     */
    findAll(): Promise<Persona[]>;

    /**
     * Finds a Persona by its primary key (CUIL).
     * @param cuil The unique CUIL of the Persona.
     * @returns A promise that resolves to the Persona entity or null if not found.
     */
    findByPk(cuil: string): Promise<Persona | null>;

    /**
     * Creates a new Persona.
     * @param persona The Persona entity to create.
     * @returns A promise that resolves to the created Persona entity.
     * @throws AppError if the Persona already exists.
     */
    create(persona: Persona): Promise<Persona>;

    /**
     * Updates an existing Persona.
     * @param persona The Persona entity with updated values.
     * @returns A promise that resolves to the updated Persona entity.
     * @throws AppError if the Persona does not exist.
     */
    update(persona: Persona): Promise<Persona>;

    /**
     * Finds a Persona by its email address.
     * @param mail The email address to search for.
     * @returns A promise that resolves to the Persona entity or null if not found.
     */
    findByMail(mail: string): Promise<Persona | null>;
}
