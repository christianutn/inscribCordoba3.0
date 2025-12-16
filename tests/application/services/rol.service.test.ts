import 'reflect-metadata';
import { RolService } from '../../../src/application/services/rol.service';
import { IRolRepository } from '../../../src/domain/interfaces/IRolRepository';
import { Rol } from '../../../src/domain/entities/rol.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('RolService', () => {
    let service: RolService;
    let mockRepository: jest.Mocked<IRolRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new RolService(mockRepository);
    });

    it('should create a rol successfully', async () => {
        const rolData = {
            cod: 'ADMIN',
            nombre: 'Administrador',
        };
        const newRol = Rol.create(
            rolData.cod,
            rolData.nombre
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newRol);

        const result = await service.create(
            rolData.cod,
            rolData.nombre
        );

        expect(result).toBeInstanceOf(Rol);
        expect(result.cod).toBe(rolData.cod);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if rol already exists on create', async () => {
        const rolData = {
            cod: 'ADMIN',
            nombre: 'Administrador',
        };
        const existingRol = Rol.create(
            rolData.cod,
            rolData.nombre
        );

        mockRepository.findByPk.mockResolvedValue(existingRol);

        await expect(
            service.create(
                rolData.cod,
                rolData.nombre
            )
        ).rejects.toThrow(AppError);
    });
});
