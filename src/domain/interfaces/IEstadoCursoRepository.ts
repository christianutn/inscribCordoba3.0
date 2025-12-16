import { EstadoCurso } from '../entities/estado-curso.entity';

/**
 * Repository interface for EstadoCurso entity.
 * Defines the contract for accessing EstadoCurso data.
 */
export interface IEstadoCursoRepository {
    /**
     * Retrieves all EstadosCursos.
     * @returns A promise that resolves to an array of EstadoCurso entities.
     */
    findAll(): Promise<EstadoCurso[]>;

    /**
     * Finds an EstadoCurso by its primary key (codigo).
     * @param codigo The unique code of the EstadoCurso.
     * @returns A promise that resolves to the EstadoCurso entity or null if not found.
     */
    findByPk(codigo: string): Promise<EstadoCurso | null>;

    /**
     * Creates a new EstadoCurso.
     * @param estado The EstadoCurso entity to create.
     * @returns A promise that resolves to the created EstadoCurso entity.
     * @throws AppError if the EstadoCurso already exists.
     */
    create(estado: EstadoCurso): Promise<EstadoCurso>;

    /**
     * Updates an existing EstadoCurso.
     * @param estado The EstadoCurso entity with updated values.
     * @returns A promise that resolves to the updated EstadoCurso entity.
     * @throws AppError if the EstadoCurso does not exist.
     */
    update(estado: EstadoCurso): Promise<EstadoCurso>;
}
