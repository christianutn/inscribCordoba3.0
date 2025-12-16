import 'reflect-metadata';
import { PlataformaDictadoService } from '../../../src/application/services/plataforma-dictado.service';
import { IPlataformaDictadoRepository } from '../../../src/domain/interfaces/IPlataformaDictadoRepository';
import { PlataformaDictado } from '../../../src/domain/entities/plataforma-dictado.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('PlataformaDictadoService', () => {
    let service: PlataformaDictadoService;
    let mockRepository: jest.Mocked<IPlataformaDictadoRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new PlataformaDictadoService(mockRepository);
    });

    it('should create a plataforma successfully', async () => {
        const plataformaData = {
            cod: 'ZOOM',
            nombre: 'Zoom',
            esVigente: true,
        };
        const newPlataforma = PlataformaDictado.create(
            plataformaData.cod,
            plataformaData.nombre,
            plataformaData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newPlataforma);

        const result = await service.create(plataformaData);

        expect(result).toBeInstanceOf(PlataformaDictado);
        expect(result.cod).toBe(plataformaData.cod);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if plataforma already exists on create', async () => {
        const plataformaData = {
            cod: 'ZOOM',
            nombre: 'Zoom',
            esVigente: true,
        };
        const existingPlataforma = PlataformaDictado.create(
            plataformaData.cod,
            plataformaData.nombre,
            plataformaData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(existingPlataforma);

        await expect(service.create(plataformaData)).rejects.toThrow(AppError);
    });

    it('should update a plataforma successfully', async () => {
        const plataformaData = {
            cod: 'ZOOM',
            nombre: 'Zoom Updated',
            esVigente: false,
        };
        const updatedPlataforma = PlataformaDictado.create(
            plataformaData.cod,
            plataformaData.nombre,
            plataformaData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(updatedPlataforma); // It exists
        mockRepository.update.mockResolvedValue(updatedPlataforma);

        const result = await service.update(plataformaData);

        expect(result.nombre).toBe(plataformaData.nombre);
        expect(mockRepository.update).toHaveBeenCalled();
    });
});
