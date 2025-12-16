import { injectable, inject } from 'tsyringe';
import { IRolRepository } from '../../domain/interfaces/IRolRepository';
import { Rol } from '../../domain/entities/rol.entity';
import { AppError } from '../../domain/errors/AppError';

@injectable()
/**
 * Service for handling Rol-related business logic.
 */
export class RolService {
    /**
     * Creates an instance of RolService.
     * @param rolRepository The repository for Rol data access.
     */
    constructor(
        @inject('IRolRepository') private rolRepository: IRolRepository
    ) { }

    /**
     * Retrieves all Roles.
     * @returns A promise that resolves to an array of Rol entities.
     */
    async getAll(): Promise<Rol[]> {
        return this.rolRepository.findAll();
    }

    /**
     * Finds a Rol by its code.
     * @param cod The unique code of the Rol.
     * @returns A promise that resolves to the Rol entity.
     * @throws AppError if the Rol is not found.
     */
    async getByCod(cod: string): Promise<Rol> {
        const rol = await this.rolRepository.findByPk(cod);
        if (!rol) {
            throw new AppError(`Rol con código ${cod} no encontrado`, 404);
        }
        return rol;
    }

    /**
     * Creates a new Rol.
     * @param cod Unique code for the Rol.
     * @param nombre Name or description of the Rol.
     * @returns A promise that resolves to the created Rol entity.
     * @throws AppError if a Rol with the same code already exists.
     */
    async create(cod: string, nombre: string): Promise<Rol> {
        const existingRol = await this.rolRepository.findByPk(cod);
        if (existingRol) {
            throw new AppError(`El rol con código ${cod} ya existe`, 409);
        }

        const newRol = Rol.create(cod, nombre);
        return this.rolRepository.create(newRol);
    }

    /**
     * Updates an existing Rol.
     * @param cod Unique code of the Rol to update.
     * @param nombre Updated name or description.
     * @returns A promise that resolves to the updated Rol entity.
     * @throws AppError if the Rol does not exist.
     */
    async update(cod: string, nombre: string): Promise<Rol> {
        const existingRol = await this.rolRepository.findByPk(cod);
        if (!existingRol) {
            throw new AppError(`El rol con código ${cod} no existe`, 404);
        }

        const updatedRol = Rol.create(cod, nombre);
        return this.rolRepository.update(updatedRol);
    }
}
