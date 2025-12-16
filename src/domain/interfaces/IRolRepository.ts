import { Rol } from '../entities/rol.entity';

/**
 * Repository interface for Rol entity.
 * Defines the contract for accessing Rol data.
 */
export interface IRolRepository {
    /**
     * Retrieves all Roles.
     * @returns A promise that resolves to an array of Rol entities.
     */
    findAll(): Promise<Rol[]>;

    /**
     * Finds a Rol by its primary key (cod).
     * @param cod The unique code of the Rol.
     * @returns A promise that resolves to the Rol entity or null if not found.
     */
    findByPk(cod: string): Promise<Rol | null>;

    /**
     * Creates a new Rol.
     * @param rol The Rol entity to create.
     * @returns A promise that resolves to the created Rol entity.
     * @throws AppError if the Rol already exists.
     */
    create(rol: Rol): Promise<Rol>;

    /**
     * Updates an existing Rol.
     * @param rol The Rol entity with updated values.
     * @returns A promise that resolves to the updated Rol entity.
     * @throws AppError if the Rol does not exist.
     */
    update(rol: Rol): Promise<Rol>;
}
