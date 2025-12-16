import { Curso } from '../entities/curso.entity';

export interface ICursoRepository {
    /**
     * Finds all Curso entities.
     * @returns A promise that resolves to an array of Curso entities.
     */
    findAll(): Promise<Curso[]>;

    /**
     * Finds a Curso entity by its unique code.
     * @param cod The unique code of the Curso.
     * @returns A promise that resolves to the Curso entity if found, or null otherwise.
     */
    findByCod(cod: string): Promise<Curso | null>;

    /**
     * Creates a new Curso entity.
     * @param curso The Curso entity to create.
     * @returns A promise that resolves to the created Curso entity.
     */
    create(curso: Curso): Promise<Curso>;

    /**
     * Updates an existing Curso entity.
     * @param curso The Curso entity with updated values.
     * @returns A promise that resolves to void.
     */
    update(curso: Curso): Promise<void>;
}
