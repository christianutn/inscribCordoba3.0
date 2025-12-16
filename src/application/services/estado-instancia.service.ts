import { injectable, inject } from 'tsyringe';
import { IEstadoInstanciaRepository } from '../../domain/interfaces/IEstadoInstanciaRepository';
import { EstadoInstancia } from '../../domain/entities/estado-instancia.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateEstadoInstanciaDto, UpdateEstadoInstanciaDto } from '../dtos/estado-instancia.dto';

@injectable()
/**
 * Service for handling EstadoInstancia-related business logic.
 */
export class EstadoInstanciaService {
    /**
     * Creates an instance of EstadoInstanciaService.
     * @param estadoRepository The repository for EstadoInstancia data access.
     */
    constructor(
        @inject('IEstadoInstanciaRepository') private estadoRepository: IEstadoInstanciaRepository
    ) { }

    /**
     * Retrieves all EstadosInstancias.
     * @returns A promise that resolves to an array of EstadoInstancia entities.
     */
    async getAll(): Promise<EstadoInstancia[]> {
        return this.estadoRepository.findAll();
    }

    /**
     * Finds an EstadoInstancia by its code.
     * @param cod The unique code of the EstadoInstancia.
     * @returns A promise that resolves to the EstadoInstancia entity.
     * @throws AppError if the EstadoInstancia is not found.
     */
    async getByCod(cod: string): Promise<EstadoInstancia> {
        const estado = await this.estadoRepository.findByPk(cod);
        if (!estado) {
            throw new AppError(`Estado de instancia con código ${cod} no encontrado`, 404);
        }
        return estado;
    }

    /**
     * Creates a new EstadoInstancia.
     * @param dto The data transfer object containing EstadoInstancia details.
     * @returns A promise that resolves to the created EstadoInstancia entity.
     * @throws AppError if an EstadoInstancia with the same code already exists.
     */
    async create(dto: CreateEstadoInstanciaDto): Promise<EstadoInstancia> {
        const existing = await this.estadoRepository.findByPk(dto.cod);
        if (existing) {
            throw new AppError(`El estado de instancia con código ${dto.cod} ya existe`, 409);
        }

        const newEstado = EstadoInstancia.create(dto.cod, dto.descripcion || null);
        return this.estadoRepository.create(newEstado);
    }

    /**
     * Updates an existing EstadoInstancia.
     * @param dto The data transfer object containing EstadoInstancia details for update.
     * @returns A promise that resolves to the updated EstadoInstancia entity.
     * @throws AppError if the EstadoInstancia does not exist.
     */
    async update(dto: UpdateEstadoInstanciaDto): Promise<EstadoInstancia> {
        const existing = await this.estadoRepository.findByPk(dto.cod);
        if (!existing) {
            throw new AppError(`El estado de instancia con código ${dto.cod} no existe`, 404);
        }

        const updatedEstado = EstadoInstancia.create(dto.cod, dto.descripcion || existing.descripcion);
        return this.estadoRepository.update(updatedEstado);
    }
}
