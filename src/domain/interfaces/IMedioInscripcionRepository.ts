import { MedioInscripcion } from '../entities/medio-inscripcion.entity';

/**
 * Repository interface for MedioInscripcion entity.
 * Defines the contract for accessing MedioInscripcion data.
 */
export interface IMedioInscripcionRepository {
    /**
     * Retrieves all MediosInscripcion.
     * @returns A promise that resolves to an array of MedioInscripcion entities.
     */
    findAll(): Promise<MedioInscripcion[]>;

    /**
     * Finds a MedioInscripcion by its primary key (cod).
     * @param cod The unique code of the MedioInscripcion.
     * @returns A promise that resolves to the MedioInscripcion entity or null if not found.
     */
    findByPk(cod: string): Promise<MedioInscripcion | null>;

    /**
     * Creates a new MedioInscripcion.
     * @param medio The MedioInscripcion entity to create.
     * @returns A promise that resolves to the created MedioInscripcion entity.
     * @throws AppError if the MedioInscripcion already exists.
     */
    create(medio: MedioInscripcion): Promise<MedioInscripcion>;

    /**
     * Updates an existing MedioInscripcion.
     * @param medio The MedioInscripcion entity with updated values.
     * @returns A promise that resolves to the updated MedioInscripcion entity.
     * @throws AppError if the MedioInscripcion does not exist.
     */
    update(medio: MedioInscripcion): Promise<MedioInscripcion>;
}
