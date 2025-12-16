import { TipoCapacitacion } from '../entities/tipo-capacitacion.entity';

/**
 * Repository interface for TipoCapacitacion entity.
 * Defines the contract for accessing TipoCapacitacion data.
 */
export interface ITipoCapacitacionRepository {
    /**
     * Retrieves all TiposCapacitacion.
     * @returns A promise that resolves to an array of TipoCapacitacion entities.
     */
    findAll(): Promise<TipoCapacitacion[]>;

    /**
     * Finds a TipoCapacitacion by its primary key (cod).
     * @param cod The unique code of the TipoCapacitacion.
     * @returns A promise that resolves to the TipoCapacitacion entity or null if not found.
     */
    findByPk(cod: string): Promise<TipoCapacitacion | null>;

    /**
     * Creates a new TipoCapacitacion.
     * @param tipo The TipoCapacitacion entity to create.
     * @returns A promise that resolves to the created TipoCapacitacion entity.
     * @throws AppError if the TipoCapacitacion already exists.
     */
    create(tipo: TipoCapacitacion): Promise<TipoCapacitacion>;

    /**
     * Updates an existing TipoCapacitacion.
     * @param tipo The TipoCapacitacion entity with updated values.
     * @returns A promise that resolves to the updated TipoCapacitacion entity.
     * @throws AppError if the TipoCapacitacion does not exist.
     */
    update(tipo: TipoCapacitacion): Promise<TipoCapacitacion>;
}
