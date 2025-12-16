import { EstadoNotaAutorizacion } from '../entities/estado-nota-autorizacion.entity';

/**
 * Repository interface for EstadoNotaAutorizacion entity.
 * Defines the contract for accessing EstadoNotaAutorizacion data.
 */
export interface IEstadoNotaAutorizacionRepository {
    /**
     * Retrieves all EstadosNotasAutorizacion.
     * @returns A promise that resolves to an array of EstadoNotaAutorizacion entities.
     */
    findAll(): Promise<EstadoNotaAutorizacion[]>;

    /**
     * Finds an EstadoNotaAutorizacion by its primary key (cod).
     * @param cod The unique code of the EstadoNotaAutorizacion.
     * @returns A promise that resolves to the EstadoNotaAutorizacion entity or null if not found.
     */
    findByPk(cod: string): Promise<EstadoNotaAutorizacion | null>;

    /**
     * Creates a new EstadoNotaAutorizacion.
     * @param estado The EstadoNotaAutorizacion entity to create.
     * @returns A promise that resolves to the created EstadoNotaAutorizacion entity.
     * @throws AppError if the EstadoNotaAutorizacion already exists.
     */
    create(estado: EstadoNotaAutorizacion): Promise<EstadoNotaAutorizacion>;

    /**
     * Updates an existing EstadoNotaAutorizacion.
     * @param estado The EstadoNotaAutorizacion entity with updated values.
     * @returns A promise that resolves to the updated EstadoNotaAutorizacion entity.
     * @throws AppError if the EstadoNotaAutorizacion does not exist.
     */
    update(estado: EstadoNotaAutorizacion): Promise<EstadoNotaAutorizacion>;
}
