import 'reflect-metadata';
import { RolTutorService } from '../../../src/application/services/rol-tutor.service';
import { IRolTutorRepository } from '../../../src/domain/interfaces/IRolTutorRepository';
import { RolTutor } from '../../../src/domain/entities/rol-tutor.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('RolTutorService', () => {
    let service: RolTutorService;
    let mockRepository: jest.Mocked<IRolTutorRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new RolTutorService(mockRepository);
    });

    it('should create a rol tutor successfully', async () => {
        const rolData = {
            cod: 'TITULAR',
            nombre: 'Tutor Titular',
        };
        const newRol = RolTutor.create(
            rolData.cod,
            rolData.nombre
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newRol);

        const result = await service.create(rolData);

        expect(result).toBeInstanceOf(RolTutor);
        expect(result.cod).toBe(rolData.cod);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if rol tutor already exists on create', async () => {
        const rolData = {
            cod: 'TITULAR',
            nombre: 'Tutor Titular',
        };
        const existingRol = RolTutor.create(
            rolData.cod,
            rolData.nombre
        );

        mockRepository.findByPk.mockResolvedValue(existingRol);

        await expect(service.create(rolData)).rejects.toThrow(AppError);
    });

    it('should update a rol tutor successfully', async () => {
        const rolData = {
            cod: 'TITULAR',
            nombre: 'Tutor Titular Actualizado',
        };
        const updatedRol = RolTutor.create(
            rolData.cod,
            rolData.nombre
        );

        mockRepository.findByPk.mockResolvedValue(updatedRol); // It exists
        mockRepository.update.mockResolvedValue(updatedRol);

        const result = await service.update(rolData);

        expect(result.nombre).toBe(rolData.nombre);
        expect(mockRepository.update).toHaveBeenCalled();
    });
});
