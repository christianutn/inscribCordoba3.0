import { injectable, inject } from 'tsyringe';
import { IMinisterioRepository } from '../../domain/interfaces/IMinisterioRepository';
import { Ministerio } from '../../domain/entities/ministerio.entity';
import { CreateMinisterioDto, UpdateMinisterioDTO } from '../dtos/create-ministerio.dto';

@injectable()
/**
 * Service for handling Ministerio-related business logic.
 */
export class MinisterioService {
    /**
     * Creates an instance of MinisterioService.
     * @param repository The repository for Ministerio data access.
     */
    constructor(
        @inject('IMinisterioRepository')
        private readonly repository: IMinisterioRepository
    ) { }

    /**
     * Retrieves all Ministerios.
     * @returns A promise that resolves to an array of Ministerio entities.
     */
    async getAll(): Promise<Ministerio[]> {
        const ministerios = await this.repository.findAll();
        return ministerios;
    }

    /**
     * Creates a new Ministerio.
     * @param dto The data transfer object containing Ministerio details.
     * @returns A promise that resolves to the created Ministerio entity.
     * @throws AppError if a Ministerio with the same code already exists (handled by repository).
     */
    async create(dto: CreateMinisterioDto): Promise<Ministerio> {
        const ministerio = Ministerio.create(
            dto.cod,
            dto.nombre ?? null,
            dto.esVigente ?? null
        );
        return this.repository.create(ministerio);
    }

    /**
     * Updates an existing Ministerio.
     * @param dto The data transfer object containing Ministerio details for update.
     * @returns A promise that resolves to the updated Ministerio entity.
     * @throws AppError if the Ministerio does not exist (handled by repository).
     */
    async update(dto: UpdateMinisterioDTO): Promise<Ministerio> {

        const ministerio = Ministerio.create(
            dto.cod,
            dto.nombre ?? null,
            dto.esVigente ?? null
        );
        return this.repository.update(ministerio);
    }

}
