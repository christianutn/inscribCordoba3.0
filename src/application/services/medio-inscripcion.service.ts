import { injectable, inject } from 'tsyringe';
import { IMedioInscripcionRepository } from '../../domain/interfaces/IMedioInscripcionRepository';
import { MedioInscripcion } from '../../domain/entities/medio-inscripcion.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateMedioInscripcionDto, UpdateMedioInscripcionDto } from '../dtos/medio-inscripcion.dto';

@injectable()
/**
 * Service for handling MedioInscripcion-related business logic.
 */
export class MedioInscripcionService {
    /**
     * Creates an instance of MedioInscripcionService.
     * @param medioRepository The repository for MedioInscripcion data access.
     */
    constructor(
        @inject('IMedioInscripcionRepository') private medioRepository: IMedioInscripcionRepository
    ) { }

    /**
     * Retrieves all MediosInscripcion.
     * @returns A promise that resolves to an array of MedioInscripcion entities.
     */
    async getAll(): Promise<MedioInscripcion[]> {
        return this.medioRepository.findAll();
    }

    /**
     * Finds a MedioInscripcion by its code.
     * @param cod The unique code of the MedioInscripcion.
     * @returns A promise that resolves to the MedioInscripcion entity.
     * @throws AppError if the MedioInscripcion is not found.
     */
    async getByCod(cod: string): Promise<MedioInscripcion> {
        const medio = await this.medioRepository.findByPk(cod);
        if (!medio) {
            throw new AppError(`Medio de inscripción con código ${cod} no encontrado`, 404);
        }
        return medio;
    }

    /**
     * Creates a new MedioInscripcion.
     * @param dto The data transfer object containing MedioInscripcion details.
     * @returns A promise that resolves to the created MedioInscripcion entity.
     * @throws AppError if a MedioInscripcion with the same code already exists.
     */
    async create(dto: CreateMedioInscripcionDto): Promise<MedioInscripcion> {
        const existing = await this.medioRepository.findByPk(dto.cod);
        if (existing) {
            throw new AppError(`El medio de inscripción con código ${dto.cod} ya existe`, 409);
        }

        const newMedio = MedioInscripcion.create(dto.cod, dto.nombre || null, dto.esVigente || null);
        return this.medioRepository.create(newMedio);
    }

    /**
     * Updates an existing MedioInscripcion.
     * @param dto The data transfer object containing MedioInscripcion details for update.
     * @returns A promise that resolves to the updated MedioInscripcion entity.
     * @throws AppError if the MedioInscripcion does not exist.
     */
    async update(dto: UpdateMedioInscripcionDto): Promise<MedioInscripcion> {
        const existing = await this.medioRepository.findByPk(dto.cod);
        if (!existing) {
            throw new AppError(`El medio de inscripción con código ${dto.cod} no existe`, 404);
        }

        const updatedMedio = MedioInscripcion.create(dto.cod, dto.nombre || null, dto.esVigente || null);
        return this.medioRepository.update(updatedMedio);
    }
}
