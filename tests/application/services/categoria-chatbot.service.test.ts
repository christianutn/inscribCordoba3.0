import 'reflect-metadata';
import { CategoriaChatbotService } from '../../../src/application/services/categoria-chatbot.service';
import { ICategoriaChatbotRepository } from '../../../src/domain/interfaces/ICategoriaChatbotRepository';
import { CategoriaChatbot } from '../../../src/domain/entities/categoria-chatbot.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('CategoriaChatbotService', () => {
    let service: CategoriaChatbotService;
    let mockRepository: jest.Mocked<ICategoriaChatbotRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
            findByNombre: jest.fn(),
        };
        service = new CategoriaChatbotService(mockRepository);
    });

    it('should create a categoria successfully', async () => {
        const categoriaData = {
            nombre: 'Soporte',
        };
        const newCategoria = CategoriaChatbot.create(1, categoriaData.nombre);

        mockRepository.findByNombre.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newCategoria);

        const result = await service.create(categoriaData.nombre);

        expect(result).toBeInstanceOf(CategoriaChatbot);
        expect(result.nombre).toBe(categoriaData.nombre);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if categoria name already exists on create', async () => {
        const categoriaData = {
            nombre: 'Soporte',
        };
        const existingCategoria = CategoriaChatbot.create(1, categoriaData.nombre);

        mockRepository.findByNombre.mockResolvedValue(existingCategoria);

        await expect(
            service.create(categoriaData.nombre)
        ).rejects.toThrow(AppError);
    });

    it('should get all categories', async () => {
        const categories = [CategoriaChatbot.create(1, 'Soporte'), CategoriaChatbot.create(2, 'Ventas')];
        mockRepository.findAll.mockResolvedValue(categories);

        const result = await service.getAll();

        expect(result).toHaveLength(2);
        expect(result[0].nombre).toBe('Soporte');
    });

    it('should get a category by id', async () => {
        const category = CategoriaChatbot.create(1, 'Soporte');
        mockRepository.findById.mockResolvedValue(category);

        const result = await service.getById(1);

        expect(result.nombre).toBe('Soporte');
    });

    it('should throw error if category not found by id', async () => {
        mockRepository.findById.mockResolvedValue(null);

        await expect(service.getById(999)).rejects.toThrow(AppError);
    });

    it('should update a category successfully', async () => {
        const existingCategory = CategoriaChatbot.create(1, 'Soporte');
        mockRepository.findById.mockResolvedValue(existingCategory);
        mockRepository.findByNombre.mockResolvedValue(null); // No duplicate name

        await service.update(1, 'Soporte Tecnico');

        expect(mockRepository.update).toHaveBeenCalled();
    });

    it('should throw error on update if category does not exist', async () => {
        mockRepository.findById.mockResolvedValue(null);

        await expect(service.update(999, 'Nuevo')).rejects.toThrow(AppError);
    });

    it('should delete a category successfully', async () => {
        const existingCategory = CategoriaChatbot.create(1, 'Soporte');
        mockRepository.findById.mockResolvedValue(existingCategory);

        await service.delete(1);
        expect(mockRepository.delete).toHaveBeenCalledWith(1);
    });

    it('should throw error on delete if category does not exist', async () => {
        mockRepository.findById.mockResolvedValue(null);

        await expect(service.delete(999)).rejects.toThrow(AppError);
    });
});
