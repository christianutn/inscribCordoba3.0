import { injectable, inject } from 'tsyringe';
import { ITipoCapacitacionRepository } from '../../domain/interfaces/ITipoCapacitacionRepository';
import { TipoCapacitacion } from '../../domain/entities/tipo-capacitacion.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateTipoCapacitacionDto, UpdateTipoCapacitacionDto } from '../dtos/tipo-capacitacion.dto';

@injectable()
/**
 * Service for handling TipoCapacitacion-related business logic.
 */
export class TipoCapacitacionService {
    /**
     * Creates an instance of TipoCapacitacionService.
     * @param tipoCapacitacionRepository The repository for TipoCapacitacion data access.
     */
    constructor(
        @inject('ITipoCapacitacionRepository') private tipoCapacitacionRepository: ITipoCapacitacionRepository
    ) { }

    /**
     * Retrieves all TiposCapacitacion.
     * @returns A promise that resolves to an array of TipoCapacitacion entities.
     */
    async getAll(): Promise<TipoCapacitacion[]> {
        return this.tipoCapacitacionRepository.findAll();
    }

    /**
     * Finds a TipoCapacitacion by its code.
     * @param cod The unique code of the TipoCapacitacion.
     * @returns A promise that resolves to the TipoCapacitacion entity.
     * @throws AppError if the TipoCapacitacion is not found.
     */
    async getByCod(cod: string): Promise<TipoCapacitacion> {
        const tipo = await this.tipoCapacitacionRepository.findByPk(cod);
        if (!tipo) {
            throw new AppError(`Tipo de capacitación con código ${cod} no encontrado`, 404);
        }
        return tipo;
    }

    /**
     * Creates a new TipoCapacitacion.
     * @param dto The data transfer object containing TipoCapacitacion details.
     * @returns A promise that resolves to the created TipoCapacitacion entity.
     * @throws AppError if a TipoCapacitacion with the same code already exists.
     */
    async create(dto: CreateTipoCapacitacionDto): Promise<TipoCapacitacion> {
        const existing = await this.tipoCapacitacionRepository.findByPk(dto.cod);
        if (existing) {
            throw new AppError(`El tipo de capacitación con código ${dto.cod} ya existe`, 409);
        }

        const newTipo = TipoCapacitacion.create(dto.cod, dto.nombre || null, dto.esVigente || null);
        return this.tipoCapacitacionRepository.create(newTipo);
    }

    /**
     * Updates an existing TipoCapacitacion.
     * @param dto The data transfer object containing TipoCapacitacion details for update.
     * @returns A promise that resolves to the updated TipoCapacitacion entity.
     * @throws AppError if the TipoCapacitacion does not exist.
     */
    async update(dto: UpdateTipoCapacitacionDto): Promise<TipoCapacitacion> {
        const existing = await this.tipoCapacitacionRepository.findByPk(dto.cod);
        if (!existing) {
            throw new AppError(`El tipo de capacitación con código ${dto.cod} no existe`, 404);
        }

        const updatedTipo = TipoCapacitacion.create(dto.cod, dto.nombre || null, dto.esVigente || null);
        return this.tipoCapacitacionRepository.update(updatedTipo);
    }
}
