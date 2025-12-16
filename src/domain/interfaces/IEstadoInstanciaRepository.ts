import { EstadoInstancia } from '../entities/estado-instancia.entity';

/**
 * Repository interface for EstadoInstancia entity.
 * Defines the contract for accessing EstadoInstancia data.
 */
export interface IEstadoInstanciaRepository {
    /**
     * Retrieves all EstadosInstancias.
     * @returns A promise that resolves to an array of EstadoInstancia entities.
     */
    findAll(): Promise<EstadoInstancia[]>;

    /**
     * Finds an EstadoInstancia by its primary key (cod).
     * @param cod The unique code of the EstadoInstancia.
     * @returns A promise that resolves to the EstadoInstancia entity or null if not found.
     */
    findByPk(cod: string): Promise<EstadoInstancia | null>;

    /**
     * Creates a new EstadoInstancia.
     * @param estado The EstadoInstancia entity to create.
     * @returns A promise that resolves to the created EstadoInstancia entity.
     * @throws AppError if the EstadoInstancia already exists.
     */
    create(estado: EstadoInstancia): Promise<EstadoInstancia>;

    /**
     * Updates an existing EstadoInstancia.
     * @param estado The EstadoInstancia entity with updated values.
     * @returns A promise that resolves to the updated EstadoInstancia entity.
     * @throws AppError if the EstadoInstancia does not exist.
     */
    update(estado: EstadoInstancia): Promise<EstadoInstancia>;
}
