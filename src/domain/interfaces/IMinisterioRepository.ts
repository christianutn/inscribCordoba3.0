import { Ministerio } from '../entities/ministerio.entity';

/**
 * Repository interface for Ministerio entity.
 * Defines the contract for accessing Ministerio data.
 */
export interface IMinisterioRepository {
    /**
     * Retrieves all Ministerios.
     * @returns A promise that resolves to an array of Ministerio entities.
     */
    findAll(): Promise<Ministerio[]>;

    /**
     * Creates a new Ministerio.
     * @param ministerio The Ministerio entity to create.
     * @returns A promise that resolves to the created Ministerio entity.
     * @throws AppError if the Ministerio already exists.
     */
    create(ministerio: Ministerio): Promise<Ministerio>;

    /**
     * Finds a Ministerio by its primary key (cod).
     * @param cod The unique code of the Ministerio.
     * @returns A promise that resolves to the Ministerio entity or null if not found.
     */
    findByPk(cod: string): Promise<Ministerio | null>;

    /**
     * Updates an existing Ministerio.
     * @param ministerio The Ministerio entity with updated values.
     * @returns A promise that resolves to the updated Ministerio entity.
     * @throws AppError if the Ministerio does not exist.
     */
    update(ministerio: Ministerio): Promise<Ministerio>;
}
