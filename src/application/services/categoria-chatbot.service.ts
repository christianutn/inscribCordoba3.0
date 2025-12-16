import { injectable, inject } from 'tsyringe';
import { ICategoriaChatbotRepository } from '../../domain/interfaces/ICategoriaChatbotRepository';
import { CategoriaChatbot } from '../../domain/entities/categoria-chatbot.entity';
import { AppError } from '../../domain/errors/AppError';

@injectable()
/**
 * Service for handling CategoriaChatbot-related business logic.
 */
export class CategoriaChatbotService {
    /**
     * Creates an instance of CategoriaChatbotService.
     * @param categoriaChatbotRepository The repository for CategoriaChatbot data access.
     */
    constructor(
        @inject('ICategoriaChatbotRepository') private categoriaChatbotRepository: ICategoriaChatbotRepository
    ) { }

    /**
     * Retrieves all CategoriaChatbot.
     * @returns A promise that resolves to an array of CategoriaChatbot entities.
     */
    async getAll(): Promise<CategoriaChatbot[]> {
        return this.categoriaChatbotRepository.findAll();
    }

    /**
     * Finds a CategoriaChatbot by its id.
     * @param id The unique identifier of the CategoriaChatbot.
     * @returns A promise that resolves to the CategoriaChatbot entity.
     * @throws AppError if the CategoriaChatbot is not found.
     */
    async getById(id: number): Promise<CategoriaChatbot> {
        const categoria = await this.categoriaChatbotRepository.findById(id);
        if (!categoria) {
            throw new AppError(`Categoría con id ${id} no encontrada`, 404);
        }
        return categoria;
    }

    /**
     * Creates a new CategoriaChatbot.
     * @param nombre Name of the CategoriaChatbot.
     * @returns A promise that resolves to the created CategoriaChatbot entity.
     * @throws AppError if a CategoriaChatbot with the same name already exists.
     */
    async create(nombre: string): Promise<CategoriaChatbot> {
        // Check for duplicates by name if logical
        const existing = await this.categoriaChatbotRepository.findByNombre(nombre);
        if (existing) {
            throw new AppError(`La categoría '${nombre}' ya existe`, 409);
        }

        const newCategoria = CategoriaChatbot.create(0, nombre); // 0 or whatever as ID is auto-generated
        return this.categoriaChatbotRepository.create(newCategoria);
    }

    /**
     * Updates an existing CategoriaChatbot.
     * @param id Unique identifier of the CategoriaChatbot to update.
     * @param nombre Updated name.
     * @returns A promise that resolves to the updated CategoriaChatbot entity.
     * @throws AppError if the CategoriaChatbot does not exist.
     */
    async update(id: number, nombre: string): Promise<void> {
        const existingCategoria = await this.categoriaChatbotRepository.findById(id);
        if (!existingCategoria) {
            throw new AppError(`La categoría con id ${id} no existe`, 404);
        }

        // Check duplicate name on update if changed
        if (nombre !== existingCategoria.nombre) {
            const duplicate = await this.categoriaChatbotRepository.findByNombre(nombre);
            if (duplicate) {
                throw new AppError(`La categoría con nombre '${nombre}' ya existe`, 409);
            }
        }

        const updatedCategoria = CategoriaChatbot.create(id, nombre);
        await this.categoriaChatbotRepository.update(updatedCategoria);
    }

    /**
     * Deletes a CategoriaChatbot.
     * @param id Unique identifier of the CategoriaChatbot to delete.
     * @returns A promise that resolves to void.
     * @throws AppError if the CategoriaChatbot does not exist.
     */
    async delete(id: number): Promise<void> {
        const existingCategoria = await this.categoriaChatbotRepository.findById(id);
        if (!existingCategoria) {
            throw new AppError(`La categoría con id ${id} no existe`, 404);
        }
        await this.categoriaChatbotRepository.delete(id);
    }
}
