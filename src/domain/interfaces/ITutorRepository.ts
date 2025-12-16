import { Tutor } from '../entities/tutor.entity';

/**
 * Interface for Tutor repository.
 * Defines standard CRUD operations for Tutors.
 */
export interface ITutorRepository {
    /**
     * Finds a Tutor by their CUIL.
     * @param cuil The Tutor's CUIL.
     * @returns The Tutor entity if found, null otherwise.
     */
    findByCuil(cuil: string): Promise<Tutor | null>;

    /**
     * Retrieves all Tutors.
     * @returns An array of Tutor entities.
     */
    findAll(): Promise<Tutor[]>;

    /**
     * Creates a new Tutor.
     * @param tutor The Tutor entity to create.
     * @returns The created Tutor entity.
     */
    create(tutor: Tutor): Promise<Tutor>;

    /**
     * Updates an existing Tutor.
     * @param tutor The Tutor entity to update.
     * @returns The updated Tutor entity.
     */
    update(tutor: Tutor): Promise<Tutor>;
}
