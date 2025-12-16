import 'reflect-metadata';
import { EstadoNotaAutorizacionService } from '../../../src/application/services/estado-nota-autorizacion.service';
import { IEstadoNotaAutorizacionRepository } from '../../../src/domain/interfaces/IEstadoNotaAutorizacionRepository';
import { EstadoNotaAutorizacion } from '../../../src/domain/entities/estado-nota-autorizacion.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('EstadoNotaAutorizacionService', () => {
    let service: EstadoNotaAutorizacionService;
    let mockRepository: jest.Mocked<IEstadoNotaAutorizacionRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new EstadoNotaAutorizacionService(mockRepository);
    });

    it('should create an estado nota autorizacion successfully', async () => {
        const estadoData = {
            cod: 'AUTORIZADA',
            nombre: 'Nota Autorizada',
        };
        const newEstado = EstadoNotaAutorizacion.create(
            estadoData.cod,
            estadoData.nombre
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newEstado);

        const result = await service.create(estadoData);

        expect(result).toBeInstanceOf(EstadoNotaAutorizacion);
        expect(result.cod).toBe(estadoData.cod);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if estado nota autorizacion already exists on create', async () => {
        const estadoData = {
            cod: 'AUTORIZADA',
            nombre: 'Nota Autorizada',
        };
        const existingEstado = EstadoNotaAutorizacion.create(
            estadoData.cod,
            estadoData.nombre
        );

        mockRepository.findByPk.mockResolvedValue(existingEstado);

        await expect(service.create(estadoData)).rejects.toThrow(AppError);
    });

    it('should update an estado nota autorizacion successfully', async () => {
        const estadoData = {
            cod: 'AUTORIZADA',
            nombre: 'Nota Autorizada Actualizada',
        };
        const updatedEstado = EstadoNotaAutorizacion.create(
            estadoData.cod,
            estadoData.nombre
        );

        mockRepository.findByPk.mockResolvedValue(updatedEstado); // It exists
        mockRepository.update.mockResolvedValue(updatedEstado);

        const result = await service.update(estadoData);

        expect(result.nombre).toBe(estadoData.nombre);
        expect(mockRepository.update).toHaveBeenCalled();
    });
});
