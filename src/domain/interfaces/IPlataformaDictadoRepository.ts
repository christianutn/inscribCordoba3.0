import { PlataformaDictado } from '../entities/plataforma-dictado.entity';

/**
 * Repository interface for PlataformaDictado entity.
 * Defines the contract for accessing PlataformaDictado data.
 */
export interface IPlataformaDictadoRepository {
    /**
     * Retrieves all PlataformasDictado.
     * @returns A promise that resolves to an array of PlataformaDictado entities.
     */
    findAll(): Promise<PlataformaDictado[]>;

    /**
     * Finds a PlataformaDictado by its primary key (cod).
     * @param cod The unique code of the PlataformaDictado.
     * @returns A promise that resolves to the PlataformaDictado entity or null if not found.
     */
    findByPk(cod: string): Promise<PlataformaDictado | null>;

    /**
     * Creates a new PlataformaDictado.
     * @param plataforma The PlataformaDictado entity to create.
     * @returns A promise that resolves to the created PlataformaDictado entity.
     * @throws AppError if the PlataformaDictado already exists.
     */
    create(plataforma: PlataformaDictado): Promise<PlataformaDictado>;

    /**
     * Updates an existing PlataformaDictado.
     * @param plataforma The PlataformaDictado entity with updated values.
     * @returns A promise that resolves to the updated PlataformaDictado entity.
     * @throws AppError if the PlataformaDictado does not exist.
     */
    update(plataforma: PlataformaDictado): Promise<PlataformaDictado>;
}
