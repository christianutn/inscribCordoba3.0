import { injectable, inject } from 'tsyringe';
import { IRolTutorRepository } from '../../domain/interfaces/IRolTutorRepository';
import { RolTutor } from '../../domain/entities/rol-tutor.entity';
import { AppError } from '../../domain/errors/AppError';
import { CreateRolTutorDto, UpdateRolTutorDto } from '../dtos/rol-tutor.dto';

@injectable()
/**
 * Service for handling RolTutor-related business logic.
 */
export class RolTutorService {
    /**
     * Creates an instance of RolTutorService.
     * @param rolRepository The repository for RolTutor data access.
     */
    constructor(
        @inject('IRolTutorRepository') private rolRepository: IRolTutorRepository
    ) { }

    /**
     * Retrieves all RolesTutor.
     * @returns A promise that resolves to an array of RolTutor entities.
     */
    async getAll(): Promise<RolTutor[]> {
        return this.rolRepository.findAll();
    }

    /**
     * Finds a RolTutor by its code.
     * @param cod The unique code of the RolTutor.
     * @returns A promise that resolves to the RolTutor entity.
     * @throws AppError if the RolTutor is not found.
     */
    async getByCod(cod: string): Promise<RolTutor> {
        const rol = await this.rolRepository.findByPk(cod);
        if (!rol) {
            throw new AppError(`Rol de tutor con código ${cod} no encontrado`, 404);
        }
        return rol;
    }

    /**
     * Creates a new RolTutor.
     * @param dto The data transfer object containing RolTutor details.
     * @returns A promise that resolves to the created RolTutor entity.
     * @throws AppError if a RolTutor with the same code already exists.
     */
    async create(dto: CreateRolTutorDto): Promise<RolTutor> {
        const existing = await this.rolRepository.findByPk(dto.cod);
        if (existing) {
            throw new AppError(`El rol de tutor con código ${dto.cod} ya existe`, 409);
        }

        const newRol = RolTutor.create(dto.cod, dto.nombre || null);
        return this.rolRepository.create(newRol);
    }

    /**
     * Updates an existing RolTutor.
     * @param dto The data transfer object containing RolTutor details for update.
     * @returns A promise that resolves to the updated RolTutor entity.
     * @throws AppError if the RolTutor does not exist.
     */
    async update(dto: UpdateRolTutorDto): Promise<RolTutor> {
        const existing = await this.rolRepository.findByPk(dto.cod);
        if (!existing) {
            throw new AppError(`El rol de tutor con código ${dto.cod} no existe`, 404);
        }

        const updatedRol = RolTutor.create(dto.cod, dto.nombre || existing.nombre);
        return this.rolRepository.update(updatedRol);
    }
}
