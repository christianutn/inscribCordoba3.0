import { injectable, inject } from 'tsyringe';
import { IEstadoNotaAutorizacionRepository } from '../../domain/interfaces/IEstadoNotaAutorizacionRepository';
import { EstadoNotaAutorizacion } from '../../domain/entities/estado-nota-autorizacion.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateEstadoNotaAutorizacionDto, UpdateEstadoNotaAutorizacionDto } from '../dtos/estado-nota-autorizacion.dto';

@injectable()
/**
 * Service for handling EstadoNotaAutorizacion-related business logic.
 */
export class EstadoNotaAutorizacionService {
    /**
     * Creates an instance of EstadoNotaAutorizacionService.
     * @param estadoRepository The repository for EstadoNotaAutorizacion data access.
     */
    constructor(
        @inject('IEstadoNotaAutorizacionRepository') private estadoRepository: IEstadoNotaAutorizacionRepository
    ) { }

    /**
     * Retrieves all EstadosNotasAutorizacion.
     * @returns A promise that resolves to an array of EstadoNotaAutorizacion entities.
     */
    async getAll(): Promise<EstadoNotaAutorizacion[]> {
        return this.estadoRepository.findAll();
    }

    /**
     * Finds an EstadoNotaAutorizacion by its code.
     * @param cod The unique code of the EstadoNotaAutorizacion.
     * @returns A promise that resolves to the EstadoNotaAutorizacion entity.
     * @throws AppError if the EstadoNotaAutorizacion is not found.
     */
    async getByCod(cod: string): Promise<EstadoNotaAutorizacion> {
        const estado = await this.estadoRepository.findByPk(cod);
        if (!estado) {
            throw new AppError(`Estado de nota con código ${cod} no encontrado`, 404);
        }
        return estado;
    }

    /**
     * Creates a new EstadoNotaAutorizacion.
     * @param dto The data transfer object containing EstadoNotaAutorizacion details.
     * @returns A promise that resolves to the created EstadoNotaAutorizacion entity.
     * @throws AppError if an EstadoNotaAutorizacion with the same code already exists.
     */
    async create(dto: CreateEstadoNotaAutorizacionDto): Promise<EstadoNotaAutorizacion> {
        const existing = await this.estadoRepository.findByPk(dto.cod);
        if (existing) {
            throw new AppError(`El estado de nota con código ${dto.cod} ya existe`, 409);
        }

        const newEstado = EstadoNotaAutorizacion.create(dto.cod, dto.nombre);
        return this.estadoRepository.create(newEstado);
    }

    /**
     * Updates an existing EstadoNotaAutorizacion.
     * @param dto The data transfer object containing EstadoNotaAutorizacion details for update.
     * @returns A promise that resolves to the updated EstadoNotaAutorizacion entity.
     * @throws AppError if the EstadoNotaAutorizacion does not exist.
     */
    async update(dto: UpdateEstadoNotaAutorizacionDto): Promise<EstadoNotaAutorizacion> {
        const existing = await this.estadoRepository.findByPk(dto.cod);
        if (!existing) {
            throw new AppError(`El estado de nota con código ${dto.cod} no existe`, 404);
        }

        const updatedEstado = EstadoNotaAutorizacion.create(dto.cod, dto.nombre || existing.nombre);
        return this.estadoRepository.update(updatedEstado);
    }
}
