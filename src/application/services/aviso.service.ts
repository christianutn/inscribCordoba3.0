import { injectable, inject } from 'tsyringe';
import { IAvisoRepository } from '../../domain/interfaces/IAvisoRepository';
import { Aviso } from '../../domain/entities/aviso.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateAvisoDto, UpdateAvisoDto } from '../dtos/aviso.dto';

@injectable()
/**
 * Service for handling Aviso-related business logic.
 */
export class AvisoService {
    /**
     * Creates an instance of AvisoService.
     * @param avisoRepository The repository for Aviso data access.
     */
    constructor(
        @inject('IAvisoRepository') private avisoRepository: IAvisoRepository
    ) { }

    /**
     * Retrieves all Avisos.
     * @returns A promise that resolves to an array of Aviso entities.
     */
    async getAll(): Promise<Aviso[]> {
        return this.avisoRepository.findAll();
    }

    /**
     * Finds an Aviso by its id.
     * @param id The unique identifier of the Aviso.
     * @returns A promise that resolves to the Aviso entity.
     * @throws AppError if the Aviso is not found.
     */
    async getById(id: number): Promise<Aviso> {
        const aviso = await this.avisoRepository.findById(id);
        if (!aviso) {
            throw new AppError(`Aviso con id ${id} no encontrado`, 404);
        }
        return aviso;
    }

    /**
     * Creates a new Aviso.
     * @param createAvisoDto Data to create a new Aviso.
     * @returns A promise that resolves to the created Aviso entity.
     */
    async create(createAvisoDto: CreateAvisoDto): Promise<Aviso> {
        const newAviso = Aviso.create(
            0,
            createAvisoDto.titulo,
            createAvisoDto.contenido,
            createAvisoDto.icono,
            createAvisoDto.visible ?? true,
            new Date()
        );
        return this.avisoRepository.create(newAviso);
    }

    /**
     * Updates an existing Aviso.
     * @param updateAvisoDto Data to update an Aviso.
     * @returns A promise that resolves to the updated Aviso entity.
     * @throws AppError if the Aviso does not exist.
     */
    async update(updateAvisoDto: UpdateAvisoDto): Promise<void> {
        const existingAviso = await this.avisoRepository.findById(updateAvisoDto.id);
        if (!existingAviso) {
            throw new AppError(`El aviso con id ${updateAvisoDto.id} no existe`, 404);
        }

        const updatedAviso = Aviso.create(
            updateAvisoDto.id,
            updateAvisoDto.titulo ?? existingAviso.titulo,
            updateAvisoDto.contenido ?? existingAviso.contenido,
            updateAvisoDto.icono ?? existingAviso.icono,
            updateAvisoDto.visible ?? existingAviso.visible,
            existingAviso.createdAt
        );

        await this.avisoRepository.update(updatedAviso);
    }

    /**
     * Deletes an Aviso.
     * @param id Unique identifier of the Aviso to delete.
     * @returns A promise that resolves to void.
     * @throws AppError if the Aviso does not exist.
     */
    async delete(id: number): Promise<void> {
        const existingAviso = await this.avisoRepository.findById(id);
        if (!existingAviso) {
            throw new AppError(`El aviso con id ${id} no existe`, 404);
        }
        await this.avisoRepository.delete(id);
    }
}
