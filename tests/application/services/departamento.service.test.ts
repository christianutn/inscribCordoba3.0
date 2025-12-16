import 'reflect-metadata';
import { DepartamentoService } from '../../../src/application/services/departamento.service';
import { IDepartamentoRepository } from '../../../src/domain/interfaces/IDepartamentoRepository';
import { Departamento } from '../../../src/domain/entities/departamento.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('DepartamentoService', () => {
    let service: DepartamentoService;
    let mockRepository: jest.Mocked<IDepartamentoRepository>;

    beforeEach(() => {
        mockRepository = {
            getAll: jest.fn(),
            getById: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };
        service = new DepartamentoService(mockRepository);
    });

    it('should return all departamentos', async () => {
        const departamentos = [Departamento.create(1, 'Sales'), Departamento.create(2, 'IT')];
        mockRepository.getAll.mockResolvedValue(departamentos);

        const result = await service.getAll();

        expect(result).toEqual(departamentos);
        expect(mockRepository.getAll).toHaveBeenCalled();
    });

    it('should return a departamento by id', async () => {
        const departamento = Departamento.create(1, 'Sales');
        mockRepository.getById.mockResolvedValue(departamento);

        const result = await service.getById(1);

        expect(result).toEqual(departamento);
        expect(mockRepository.getById).toHaveBeenCalledWith(1);
    });

    it('should throw error when departamento not found by id', async () => {
        mockRepository.getById.mockResolvedValue(null);

        await expect(service.getById(1)).rejects.toThrow(AppError);
        await expect(service.getById(1)).rejects.toThrow('Departamento no encontrado');
    });

    it('should create a departamento', async () => {
        const dto = { nombre: 'HR' };
        const departamento = Departamento.create(1, 'HR');
        mockRepository.create.mockResolvedValue(departamento);

        const result = await service.create(dto);

        expect(result).toEqual(departamento);
        expect(mockRepository.create).toHaveBeenCalledWith(dto);
    });

    it('should update a departamento', async () => {
        const id = 1;
        const dto = { nombre: 'HR Updated' };
        const existingDepartamento = Departamento.create(1, 'HR');
        const updatedDepartamento = Departamento.create(1, 'HR Updated');

        mockRepository.getById.mockResolvedValue(existingDepartamento);
        mockRepository.update.mockResolvedValue(updatedDepartamento);

        const result = await service.update(id, dto);

        expect(result).toEqual(updatedDepartamento);
        expect(mockRepository.update).toHaveBeenCalledWith(id, dto);
    });

    it('should throw error when updating non-existent departamento', async () => {
        mockRepository.getById.mockResolvedValue(null);

        await expect(service.update(1, { nombre: 'New' })).rejects.toThrow(AppError);
    });

    it('should delete a departamento', async () => {
        const existingDepartamento = Departamento.create(1, 'HR');
        mockRepository.getById.mockResolvedValue(existingDepartamento);
        mockRepository.delete.mockResolvedValue(true);

        await service.delete(1);

        expect(mockRepository.delete).toHaveBeenCalledWith(1);
    });

    it('should throw error when deleting non-existent departamento', async () => {
        mockRepository.getById.mockResolvedValue(null);

        await expect(service.delete(1)).rejects.toThrow(AppError);
    });
});
