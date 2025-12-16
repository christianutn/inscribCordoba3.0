import 'reflect-metadata';
import { TutorService } from '../../../src/application/services/tutor.service';
import { ITutorRepository } from '../../../src/domain/interfaces/ITutorRepository';
import { IPersonaRepository } from '../../../src/domain/interfaces/IPersonaRepository';
import { IAreaRepository } from '../../../src/domain/interfaces/IAreaRepository';
import { CreateTutorDto } from '../../../src/application/dtos/tutor/CreateTutorDto';
import { AppError } from '../../../src/domain/errors/AppError';
import { Tutor } from '../../../src/domain/entities/tutor.entity';
import { Persona } from '../../../src/domain/entities/persona.entity';
import { Area } from '../../../src/domain/entities/area.entity';

describe('TutorService', () => {
    let service: TutorService;
    let mockTutorRepository: jest.Mocked<ITutorRepository>;
    let mockPersonaRepository: jest.Mocked<IPersonaRepository>;
    let mockAreaRepository: jest.Mocked<IAreaRepository>;

    beforeEach(() => {
        mockTutorRepository = {
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
            findAll: jest.fn(),
            findByCuil: jest.fn(),
            findByPk: jest.fn(),
        } as unknown as jest.Mocked<ITutorRepository>;

        mockPersonaRepository = {
            create: jest.fn(),
            update: jest.fn(),
            findByPk: jest.fn(),
            findByMail: jest.fn(),
            findAll: jest.fn(),
        } as unknown as jest.Mocked<IPersonaRepository>;

        mockAreaRepository = {
            findByCod: jest.fn(),
            findAll: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
            getById: jest.fn(),
            getAll: jest.fn(),
            findByPk: jest.fn(), // Often findByCod is aliased or used directly, checking implementation
        } as unknown as jest.Mocked<IAreaRepository>;

        service = new TutorService(
            mockTutorRepository,
            mockPersonaRepository,
            mockAreaRepository
        );
    });

    describe('create', () => {
        const validDto: CreateTutorDto = {
            cuil: '20123456789',
            nombre: 'Juan',
            apellido: 'Perez',
            mail: 'juan@example.com',
            celular: '123456789',
            areaId: 'AREA1',
            esReferente: true
        };

        it('should create a new tutor when valid data is provided', async () => {
            mockTutorRepository.findByCuil.mockResolvedValue(null);

            const mockArea = { cod: 'AREA1', nombre: 'Area Test' } as Area;
            mockAreaRepository.findByCod.mockResolvedValue(mockArea);

            mockPersonaRepository.findByPk.mockResolvedValue(null);

            const expectedPersona = new Persona('20123456789', 'Juan', 'Perez', 'juan@example.com', '123456789');
            mockPersonaRepository.create.mockResolvedValue(expectedPersona);

            // The service creates a new Tutor instance internally. We verify the repository create call.
            const expectedTutor = new Tutor(expectedPersona, mockArea, true);
            mockTutorRepository.create.mockResolvedValue(expectedTutor);

            const result = await service.create(validDto);

            expect(mockTutorRepository.findByCuil).toHaveBeenCalledWith(validDto.cuil);
            expect(mockAreaRepository.findByCod).toHaveBeenCalledWith(validDto.areaId);
            expect(mockPersonaRepository.create).toHaveBeenCalled();
            expect(mockPersonaRepository.update).not.toHaveBeenCalled();
            expect(mockTutorRepository.create).toHaveBeenCalled();
            expect(result).toBe(expectedTutor);
        });

        it('should update persona if it already exists during tutor creation', async () => {
            mockTutorRepository.findByCuil.mockResolvedValue(null);
            const mockArea = { cod: 'AREA1' } as Area;
            mockAreaRepository.findByCod.mockResolvedValue(mockArea);

            const existingPersona = { cuil: '20123456789' } as Persona;
            mockPersonaRepository.findByPk.mockResolvedValue(existingPersona);
            mockPersonaRepository.update.mockResolvedValue(existingPersona);

            const expectedTutor = new Tutor(existingPersona, mockArea, true);
            mockTutorRepository.create.mockResolvedValue(expectedTutor);

            await service.create(validDto);

            expect(mockPersonaRepository.update).toHaveBeenCalled();
            expect(mockPersonaRepository.create).not.toHaveBeenCalled();
            expect(mockTutorRepository.create).toHaveBeenCalled();
        });

        it('should throw error if tutor already exists', async () => {
            mockTutorRepository.findByCuil.mockResolvedValue({} as Tutor);

            await expect(service.create(validDto))
                .rejects
                .toBeInstanceOf(AppError);

            try {
                await service.create(validDto);
            } catch (error: any) {
                expect(error.statusCode).toBe(409);
                expect(error.message).toBe('El tutor ya existe.');
            }
        });

        it('should throw error if area does not exist', async () => {
            mockTutorRepository.findByCuil.mockResolvedValue(null);
            mockAreaRepository.findByCod.mockResolvedValue(null);

            await expect(service.create(validDto))
                .rejects
                .toBeInstanceOf(AppError);

            try {
                await service.create(validDto);
            } catch (error: any) {
                expect(error.statusCode).toBe(404);
                expect(error.message).toBe('El área especificada no existe.');
            }
        });
    });

    describe('getAll', () => {
        it('should return an array of tutors', async () => {
            const tutors = [{}, {}] as Tutor[];
            mockTutorRepository.findAll.mockResolvedValue(tutors);

            const result = await service.getAll();

            expect(result).toBe(tutors);
            expect(mockTutorRepository.findAll).toHaveBeenCalled();
        });
    });
});
