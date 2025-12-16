import 'reflect-metadata';
import { AvisoService } from '../../../src/application/services/aviso.service';
import { IAvisoRepository } from '../../../src/domain/interfaces/IAvisoRepository';
import { Aviso } from '../../../src/domain/entities/aviso.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('AvisoService', () => {
    let service: AvisoService;
    let mockRepository: jest.Mocked<IAvisoRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };
        service = new AvisoService(mockRepository);
    });

    it('should create an aviso successfully', async () => {
        const createAvisoDto = {
            titulo: 'Nuevo Aviso',
            contenido: 'Contenido del aviso',
            icono: 'info',
            visible: true
        };
        const newAviso = Aviso.create(1, createAvisoDto.titulo, createAvisoDto.contenido, createAvisoDto.icono, createAvisoDto.visible, new Date());

        mockRepository.create.mockResolvedValue(newAviso);

        const result = await service.create(createAvisoDto);

        expect(result).toBeInstanceOf(Aviso);
        expect(result.titulo).toBe(createAvisoDto.titulo);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should get all avisos', async () => {
        const avisos = [
            Aviso.create(1, 'Aviso 1', 'Contenido 1', 'icon1', true, new Date()),
            Aviso.create(2, 'Aviso 2', 'Contenido 2', 'icon2', false, new Date())
        ];
        mockRepository.findAll.mockResolvedValue(avisos);

        const result = await service.getAll();

        expect(result).toHaveLength(2);
        expect(result[0].titulo).toBe('Aviso 1');
    });

    it('should get an aviso by id', async () => {
        const aviso = Aviso.create(1, 'Aviso 1', 'Contenido 1', 'icon1', true, new Date());
        mockRepository.findById.mockResolvedValue(aviso);

        const result = await service.getById(1);

        expect(result.titulo).toBe('Aviso 1');
    });

    it('should throw error if aviso not found by id', async () => {
        mockRepository.findById.mockResolvedValue(null);

        await expect(service.getById(999)).rejects.toThrow(AppError);
    });

    it('should update an aviso successfully', async () => {
        const existingAviso = Aviso.create(1, 'Aviso 1', 'Contenido', 'icon', true, new Date());
        const updateDto = { id: 1, titulo: 'Titulo Editado' };

        mockRepository.findById.mockResolvedValue(existingAviso);

        await service.update(updateDto);

        expect(mockRepository.update).toHaveBeenCalled();
    });

    it('should throw error on update if aviso does not exist', async () => {
        mockRepository.findById.mockResolvedValue(null);
        const updateDto = { id: 999, titulo: 'Titulo Editado' };

        await expect(service.update(updateDto)).rejects.toThrow(AppError);
    });

    it('should delete an aviso successfully', async () => {
        const existingAviso = Aviso.create(1, 'Aviso 1', 'Contenido', 'icon', true, new Date());
        mockRepository.findById.mockResolvedValue(existingAviso);

        await service.delete(1);
        expect(mockRepository.delete).toHaveBeenCalledWith(1);
    });

    it('should throw error on delete if aviso does not exist', async () => {
        mockRepository.findById.mockResolvedValue(null);

        await expect(service.delete(999)).rejects.toThrow(AppError);
    });
});
