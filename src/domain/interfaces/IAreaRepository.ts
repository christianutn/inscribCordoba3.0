import { Area } from '../entities/area.entity';

/**
 * Repository interface for Area entity.
 * Defines the contract for accessing Area data.
 */
export interface IAreaRepository {
    /**
     * Retrieves all Areas.
     * @returns A promise that resolves to an array of Area entities.
     */
    findAll(): Promise<Area[]>;

    /**
     * Finds an Area by its code.
     * @param cod The code of the Area.
     * @returns The Area entity if found, null otherwise.
     */
    findByCod(cod: string): Promise<Area | null>;

    /**
     * Creates a new Area.
     * @param area The Area entity to create.
     * @returns A promise that resolves to the created Area entity.
     * @throws AppError if the Area already exists.
     */
    create(area: Area): Promise<Area>;

    /**
     * Updates an existing Area.
     * @param area The Area entity with updated values.
     * @returns A promise that resolves to the updated Area entity.
     * @throws AppError if the Area does not exist.
     */
    update(area: Area): Promise<Area>;
}
