import { injectable, inject } from 'tsyringe';
import { IPlataformaDictadoRepository } from '../../domain/interfaces/IPlataformaDictadoRepository';
import { PlataformaDictado } from '../../domain/entities/plataforma-dictado.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreatePlataformaDictadoDto, UpdatePlataformaDictadoDto } from '../dtos/plataforma-dictado.dto';

@injectable()
/**
 * Service for handling PlataformaDictado-related business logic.
 */
export class PlataformaDictadoService {
    /**
     * Creates an instance of PlataformaDictadoService.
     * @param plataformaRepository The repository for PlataformaDictado data access.
     */
    constructor(
        @inject('IPlataformaDictadoRepository') private plataformaRepository: IPlataformaDictadoRepository
    ) { }

    /**
     * Retrieves all PlataformasDictado.
     * @returns A promise that resolves to an array of PlataformaDictado entities.
     */
    async getAll(): Promise<PlataformaDictado[]> {
        return this.plataformaRepository.findAll();
    }

    /**
     * Finds a PlataformaDictado by its code.
     * @param cod The unique code of the PlataformaDictado.
     * @returns A promise that resolves to the PlataformaDictado entity.
     * @throws AppError if the PlataformaDictado is not found.
     */
    async getByCod(cod: string): Promise<PlataformaDictado> {
        const plataforma = await this.plataformaRepository.findByPk(cod);
        if (!plataforma) {
            throw new AppError(`Plataforma de dictado con código ${cod} no encontrada`, 404);
        }
        return plataforma;
    }

    /**
     * Creates a new PlataformaDictado.
     * @param dto The data transfer object containing PlataformaDictado details.
     * @returns A promise that resolves to the created PlataformaDictado entity.
     * @throws AppError if a PlataformaDictado with the same code already exists.
     */
    async create(dto: CreatePlataformaDictadoDto): Promise<PlataformaDictado> {
        const existing = await this.plataformaRepository.findByPk(dto.cod);
        if (existing) {
            throw new AppError(`La plataforma de dictado con código ${dto.cod} ya existe`, 409);
        }

        const newPlataforma = PlataformaDictado.create(dto.cod, dto.nombre || null, dto.esVigente || null);
        return this.plataformaRepository.create(newPlataforma);
    }

    /**
     * Updates an existing PlataformaDictado.
     * @param dto The data transfer object containing PlataformaDictado details for update.
     * @returns A promise that resolves to the updated PlataformaDictado entity.
     * @throws AppError if the PlataformaDictado does not exist.
     */
    async update(dto: UpdatePlataformaDictadoDto): Promise<PlataformaDictado> {
        const existing = await this.plataformaRepository.findByPk(dto.cod);
        if (!existing) {
            throw new AppError(`La plataforma de dictado con código ${dto.cod} no existe`, 404);
        }

        const updatedPlataforma = PlataformaDictado.create(dto.cod, dto.nombre || null, dto.esVigente || null);
        return this.plataformaRepository.update(updatedPlataforma);
    }
}
