import 'reflect-metadata';
import { MedioInscripcionService } from '../../../src/application/services/medio-inscripcion.service';
import { IMedioInscripcionRepository } from '../../../src/domain/interfaces/IMedioInscripcionRepository';
import { MedioInscripcion } from '../../../src/domain/entities/medio-inscripcion.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('MedioInscripcionService', () => {
    let service: MedioInscripcionService;
    let mockRepository: jest.Mocked<IMedioInscripcionRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new MedioInscripcionService(mockRepository);
    });

    it('should create a medio inscripcion successfully', async () => {
        const medioData = {
            cod: 'WEB',
            nombre: 'Sitio Web',
            esVigente: true,
        };
        const newMedio = MedioInscripcion.create(
            medioData.cod,
            medioData.nombre,
            medioData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newMedio);

        const result = await service.create(medioData);

        expect(result).toBeInstanceOf(MedioInscripcion);
        expect(result.cod).toBe(medioData.cod);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if medio already exists on create', async () => {
        const medioData = {
            cod: 'WEB',
            nombre: 'Sitio Web',
            esVigente: true,
        };
        const existingMedio = MedioInscripcion.create(
            medioData.cod,
            medioData.nombre,
            medioData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(existingMedio);

        await expect(service.create(medioData)).rejects.toThrow(AppError);
    });

    it('should update a medio inscripcion successfully', async () => {
        const medioData = {
            cod: 'WEB',
            nombre: 'Sitio Web Updated',
            esVigente: false,
        };
        const updatedMedio = MedioInscripcion.create(
            medioData.cod,
            medioData.nombre,
            medioData.esVigente
        );

        mockRepository.findByPk.mockResolvedValue(updatedMedio); // It exists
        mockRepository.update.mockResolvedValue(updatedMedio);

        const result = await service.update(medioData);

        expect(result.nombre).toBe(medioData.nombre);
        expect(mockRepository.update).toHaveBeenCalled();
    });
});
