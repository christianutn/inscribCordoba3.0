import 'reflect-metadata';
import { CursoService } from '../../../src/application/services/curso.service';
import { ICursoRepository } from '../../../src/domain/interfaces/ICursoRepository';
import { Curso } from '../../../src/domain/entities/curso.entity';
import { CreateCursoDto, UpdateCursoDto } from '../../../src/application/dtos/create-curso.dto';
import { AppError } from '../../../src/domain/errors/AppError';

describe('CursoService', () => {
    let service: CursoService;
    let repository: jest.Mocked<ICursoRepository>;

    const mockCursoData = {
        cod: 'CUR-001',
        nombre: 'Curso De Prueba',
        cupo: 20,
        cantidadHoras: 40,
        medioInscripcion: 'WEB',
        plataformaDictado: 'MEET',
        tipoCapacitacion: 'TALLER',
        area: 'AREA-1',
        esVigente: true,
        tieneEventoCreado: false,
        esAutogestionado: false,
        tieneRestriccionEdad: false,
        tieneRestriccionDepartamento: false,
        publicaPcc: false,
        tieneCorrelatividad: false,
        estaMaquetado: false,
        estaConfigurado: false,
        aplicaSincronizacionCertificados: false,
        numeroEvento: null,
        urlCurso: null
    };

    const mockCurso = Curso.restore(
        mockCursoData.cod,
        mockCursoData.nombre,
        mockCursoData.cupo,
        mockCursoData.cantidadHoras,
        mockCursoData.medioInscripcion,
        mockCursoData.plataformaDictado,
        mockCursoData.tipoCapacitacion,
        mockCursoData.area,
        mockCursoData.esVigente,
        mockCursoData.tieneEventoCreado,
        mockCursoData.esAutogestionado,
        mockCursoData.tieneRestriccionEdad,
        mockCursoData.tieneRestriccionDepartamento,
        mockCursoData.publicaPcc,
        mockCursoData.tieneCorrelatividad,
        mockCursoData.estaMaquetado,
        mockCursoData.estaConfigurado,
        mockCursoData.aplicaSincronizacionCertificados,
        mockCursoData.numeroEvento,
        mockCursoData.urlCurso
    );

    beforeEach(() => {
        repository = {
            findAll: jest.fn(),
            findByCod: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new CursoService(repository);
    });

    describe('create', () => {
        it('should create a new curso', async () => {
            const dto: CreateCursoDto = {
                ...mockCursoData,
                esVigente: true,
                cupo: 20,
                cantidadHoras: 40,
                tieneEventoCreado: false,
                esAutogestionado: false,
                tieneRestriccionEdad: false,
                tieneRestriccionDepartamento: false,
                publicaPcc: false,
                tieneCorrelatividad: false,
                estaMaquetado: false,
                estaConfigurado: false,
                aplicaSincronizacionCertificados: false
            };

            repository.findByCod.mockResolvedValue(null);
            repository.create.mockResolvedValue(mockCurso);

            const result = await service.create(dto);

            expect(repository.findByCod).toHaveBeenCalledWith(dto.cod);
            expect(repository.create).toHaveBeenCalled();
            expect(result.cod).toBe(dto.cod);
        });

        it('should throw error if cod already exists', async () => {
            const dto: CreateCursoDto = {
                ...mockCursoData,
                esVigente: true,
                cupo: 20,
                cantidadHoras: 40,
                tieneEventoCreado: false,
                esAutogestionado: false,
                tieneRestriccionEdad: false,
                tieneRestriccionDepartamento: false,
                publicaPcc: false,
                tieneCorrelatividad: false,
                estaMaquetado: false,
                estaConfigurado: false,
                aplicaSincronizacionCertificados: false
            };

            repository.findByCod.mockResolvedValue(mockCurso);

            await expect(service.create(dto)).rejects.toThrow(AppError);
        });
    });

    describe('getAll', () => {
        it('should return array of cursos', async () => {
            repository.findAll.mockResolvedValue([mockCurso]);
            const result = await service.getAll();
            expect(result).toHaveLength(1);
            expect(result[0].cod).toBe(mockCursoData.cod);
        });
    });

    describe('getById', () => {
        it('should return curso by cod', async () => {
            repository.findByCod.mockResolvedValue(mockCurso);
            const result = await service.getById(mockCursoData.cod);
            expect(result.cod).toBe(mockCursoData.cod);
        });

        it('should throw if not found', async () => {
            repository.findByCod.mockResolvedValue(null);
            await expect(service.getById('INVALID')).rejects.toThrow(AppError);
        });
    });

    describe('update', () => {
        it('should update existing curso', async () => {
            const updateDto: UpdateCursoDto = { ...mockCursoData, nombre: 'Updated Name', esVigente: true, cupo: 20, cantidadHoras: 40, tieneEventoCreado: false, esAutogestionado: false, tieneRestriccionEdad: false, tieneRestriccionDepartamento: false, publicaPcc: false, tieneCorrelatividad: false, estaMaquetado: false, estaConfigurado: false, aplicaSincronizacionCertificados: false };
            repository.findByCod.mockResolvedValue(mockCurso);

            await service.update(mockCursoData.cod, updateDto);

            expect(repository.update).toHaveBeenCalled();
        });

        it('should throw if curso not found', async () => {
            const updateDto: UpdateCursoDto = { ...mockCursoData, nombre: 'Updated Name', esVigente: true, cupo: 20, cantidadHoras: 40, tieneEventoCreado: false, esAutogestionado: false, tieneRestriccionEdad: false, tieneRestriccionDepartamento: false, publicaPcc: false, tieneCorrelatividad: false, estaMaquetado: false, estaConfigurado: false, aplicaSincronizacionCertificados: false };
            repository.findByCod.mockResolvedValue(null);

            await expect(service.update(mockCursoData.cod, updateDto)).rejects.toThrow(AppError);
        });
    });
});
