import { injectable, inject } from 'tsyringe';
import { IAreaRepository } from '../../domain/interfaces/IAreaRepository';
import { Area } from '../../domain/entities/area.entity';
import { CreateAreaDto, UpdateAreaDto } from '../dtos/create-area.dto';

@injectable()
/**
 * Service for handling Area-related business logic.
 */
export class AreaService {
    /**
     * Creates an instance of AreaService.
     * @param repository The repository for Area data access.
     */
    constructor(
        @inject('IAreaRepository')
        private readonly repository: IAreaRepository
    ) { }

    /**
     * Retrieves all Areas.
     * @returns A promise that resolves to an array of Area entities.
     */
    async getAll(): Promise<Area[]> {
        return this.repository.findAll();
    }

    /**
     * Creates a new Area.
     * @param dto The data transfer object containing Area details.
     * @returns A promise that resolves to the created Area entity.
     * @throws AppError if an Area with the same code already exists (handled by repository).
     */
    async create(dto: CreateAreaDto): Promise<Area> {
        const area = Area.create(
            dto.cod,
            dto.nombre ?? null,
            dto.ministerio ?? null,
            dto.esVigente ?? null
        );
        return this.repository.create(area);
    }

    /**
     * Updates an existing Area.
     * @param dto The data transfer object containing Area details for update.
     * @returns A promise that resolves to the updated Area entity.
     * @throws AppError if the Area does not exist (handled by repository).
     */
    async update(dto: UpdateAreaDto): Promise<Area> {
        const area = Area.create(
            dto.cod,
            dto.nombre ?? null,
            dto.ministerio ?? null,
            dto.esVigente ?? null
        );
        return this.repository.update(area);
    }
}
