import { RolTutor } from '../entities/rol-tutor.entity';

/**
 * Repository interface for RolTutor entity.
 * Defines the contract for accessing RolTutor data.
 */
export interface IRolTutorRepository {
    /**
     * Retrieves all RolesTutor.
     * @returns A promise that resolves to an array of RolTutor entities.
     */
    findAll(): Promise<RolTutor[]>;

    /**
     * Finds a RolTutor by its primary key (cod).
     * @param cod The unique code of the RolTutor.
     * @returns A promise that resolves to the RolTutor entity or null if not found.
     */
    findByPk(cod: string): Promise<RolTutor | null>;

    /**
     * Creates a new RolTutor.
     * @param rol The RolTutor entity to create.
     * @returns A promise that resolves to the created RolTutor entity.
     * @throws AppError if the RolTutor already exists.
     */
    create(rol: RolTutor): Promise<RolTutor>;

    /**
     * Updates an existing RolTutor.
     * @param rol The RolTutor entity with updated values.
     * @returns A promise that resolves to the updated RolTutor entity.
     * @throws AppError if the RolTutor does not exist.
     */
    update(rol: RolTutor): Promise<RolTutor>;
}
