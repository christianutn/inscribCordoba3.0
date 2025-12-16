import 'reflect-metadata';
import { TipoCapacitacionService } from '../../../src/application/services/tipo-capacitacion.service';
import { ITipoCapacitacionRepository } from '../../../src/domain/interfaces/ITipoCapacitacionRepository';
import { TipoCapacitacion } from '../../../src/domain/entities/tipo-capacitacion.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('TipoCapacitacionService', () => {
    let service: TipoCapacitacionService;
    let mockRepository: jest.Mocked<ITipoCapacitacionRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new TipoCapacitacionService(mockRepository);
    });

    it('should create a tipo capacitacion successfully', async () => {
        const tipoData = {
            cod: 'PRESENCIAL',
            nombre: 'Presencial',
            esVigente: true,
        };
        const newTipo = TipoCapacitacion.create(
            tipoData.cod,
            tipoData.nombre,
            tipoData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newTipo);

        const result = await service.create(tipoData);

        expect(result).toBeInstanceOf(TipoCapacitacion);
        expect(result.cod).toBe(tipoData.cod);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if tipo capacitacion already exists on create', async () => {
        const tipoData = {
            cod: 'PRESENCIAL',
            nombre: 'Presencial',
            esVigente: true,
        };
        const existingTipo = TipoCapacitacion.create(
            tipoData.cod,
            tipoData.nombre,
            tipoData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(existingTipo);

        await expect(service.create(tipoData)).rejects.toThrow(AppError);
    });

    it('should update a tipo capacitacion successfully', async () => {
        const tipoData = {
            cod: 'PRESENCIAL',
            nombre: 'Presencial Actualizado',
            esVigente: false,
        };
        const updatedTipo = TipoCapacitacion.create(
            tipoData.cod,
            tipoData.nombre,
            tipoData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(updatedTipo); // It exists
        mockRepository.update.mockResolvedValue(updatedTipo);

        const result = await service.update(tipoData);

        expect(result.nombre).toBe(tipoData.nombre);
        expect(mockRepository.update).toHaveBeenCalled();
    });
});
