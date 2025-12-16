import { injectable, inject } from 'tsyringe';
import { IEstadoCursoRepository } from '../../domain/interfaces/IEstadoCursoRepository';
import { EstadoCurso } from '../../domain/entities/estado-curso.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateEstadoCursoDto, UpdateEstadoCursoDto } from '../dtos/estado-curso.dto';

@injectable()
/**
 * Service for handling EstadoCurso-related business logic.
 */
export class EstadoCursoService {
    /**
     * Creates an instance of EstadoCursoService.
     * @param estadoRepository The repository for EstadoCurso data access.
     */
    constructor(
        @inject('IEstadoCursoRepository') private estadoRepository: IEstadoCursoRepository
    ) { }

    /**
     * Retrieves all EstadosCursos.
     * @returns A promise that resolves to an array of EstadoCurso entities.
     */
    async getAll(): Promise<EstadoCurso[]> {
        return this.estadoRepository.findAll();
    }

    /**
     * Finds an EstadoCurso by its code.
     * @param codigo The unique code of the EstadoCurso.
     * @returns A promise that resolves to the EstadoCurso entity.
     * @throws AppError if the EstadoCurso is not found.
     */
    async getByCodigo(codigo: string): Promise<EstadoCurso> {
        const estado = await this.estadoRepository.findByPk(codigo);
        if (!estado) {
            throw new AppError(`Estado de curso con código ${codigo} no encontrado`, 404);
        }
        return estado;
    }

    /**
     * Creates a new EstadoCurso.
     * @param dto The data transfer object containing EstadoCurso details.
     * @returns A promise that resolves to the created EstadoCurso entity.
     * @throws AppError if an EstadoCurso with the same code already exists.
     */
    async create(dto: CreateEstadoCursoDto): Promise<EstadoCurso> {
        const existing = await this.estadoRepository.findByPk(dto.codigo);
        if (existing) {
            throw new AppError(`El estado de curso con código ${dto.codigo} ya existe`, 409);
        }

        const newEstado = EstadoCurso.create(dto.codigo, dto.descripcion);
        return this.estadoRepository.create(newEstado);
    }

    /**
     * Updates an existing EstadoCurso.
     * @param dto The data transfer object containing EstadoCurso details for update.
     * @returns A promise that resolves to the updated EstadoCurso entity.
     * @throws AppError if the EstadoCurso does not exist.
     */
    async update(dto: UpdateEstadoCursoDto): Promise<EstadoCurso> {
        const existing = await this.estadoRepository.findByPk(dto.codigo);
        if (!existing) {
            throw new AppError(`El estado de curso con código ${dto.codigo} no existe`, 404);
        }

        const updatedEstado = EstadoCurso.create(dto.codigo, dto.descripcion || existing.descripcion);
        return this.estadoRepository.update(updatedEstado);
    }
}
