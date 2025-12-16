import 'reflect-metadata';
import { EstadoInstanciaService } from '../../../src/application/services/estado-instancia.service';
import { IEstadoInstanciaRepository } from '../../../src/domain/interfaces/IEstadoInstanciaRepository';
import { EstadoInstancia } from '../../../src/domain/entities/estado-instancia.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('EstadoInstanciaService', () => {
    let service: EstadoInstanciaService;
    let mockRepository: jest.Mocked<IEstadoInstanciaRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new EstadoInstanciaService(mockRepository);
    });

    it('should create an estado instancia successfully', async () => {
        const estadoData = {
            cod: 'ABIERTA',
            descripcion: 'Instancia Abierta',
        };
        const newEstado = EstadoInstancia.create(
            estadoData.cod,
            estadoData.descripcion
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newEstado);

        const result = await service.create(estadoData);

        expect(result).toBeInstanceOf(EstadoInstancia);
        expect(result.cod).toBe(estadoData.cod);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if estado instancia already exists on create', async () => {
        const estadoData = {
            cod: 'ABIERTA',
            descripcion: 'Instancia Abierta',
        };
        const existingEstado = EstadoInstancia.create(
            estadoData.cod,
            estadoData.descripcion
        );

        mockRepository.findByPk.mockResolvedValue(existingEstado);

        await expect(service.create(estadoData)).rejects.toThrow(AppError);
    });

    it('should update an estado instancia successfully', async () => {
        const estadoData = {
            cod: 'ABIERTA',
            descripcion: 'Instancia Abierta Actualizada',
        };
        const updatedEstado = EstadoInstancia.create(
            estadoData.cod,
            estadoData.descripcion
        );

        mockRepository.findByPk.mockResolvedValue(updatedEstado); // It exists
        mockRepository.update.mockResolvedValue(updatedEstado);

        const result = await service.update(estadoData);

        expect(result.descripcion).toBe(estadoData.descripcion);
        expect(mockRepository.update).toHaveBeenCalled();
    });
});
