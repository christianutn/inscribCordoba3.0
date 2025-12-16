import 'reflect-metadata';
import { EstadoCursoService } from '../../../src/application/services/estado-curso.service';
import { IEstadoCursoRepository } from '../../../src/domain/interfaces/IEstadoCursoRepository';
import { EstadoCurso } from '../../../src/domain/entities/estado-curso.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('EstadoCursoService', () => {
    let service: EstadoCursoService;
    let mockRepository: jest.Mocked<IEstadoCursoRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new EstadoCursoService(mockRepository);
    });

    it('should create an estado curso successfully', async () => {
        const estadoData = {
            codigo: 'ACTIVO',
            descripcion: 'Curso Activo',
        };
        const newEstado = EstadoCurso.create(
            estadoData.codigo,
            estadoData.descripcion
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newEstado);

        const result = await service.create(estadoData);

        expect(result).toBeInstanceOf(EstadoCurso);
        expect(result.codigo).toBe(estadoData.codigo);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if estado curso already exists on create', async () => {
        const estadoData = {
            codigo: 'ACTIVO',
            descripcion: 'Curso Activo',
        };
        const existingEstado = EstadoCurso.create(
            estadoData.codigo,
            estadoData.descripcion
        );

        mockRepository.findByPk.mockResolvedValue(existingEstado);

        await expect(service.create(estadoData)).rejects.toThrow(AppError);
    });

    it('should update an estado curso successfully', async () => {
        const estadoData = {
            codigo: 'ACTIVO',
            descripcion: 'Curso Activo Actualizado',
        };
        const updatedEstado = EstadoCurso.create(
            estadoData.codigo,
            estadoData.descripcion
        );

        mockRepository.findByPk.mockResolvedValue(updatedEstado); // It exists
        mockRepository.update.mockResolvedValue(updatedEstado);

        const result = await service.update(estadoData);

        expect(result.descripcion).toBe(estadoData.descripcion);
        expect(mockRepository.update).toHaveBeenCalled();
    });
});
