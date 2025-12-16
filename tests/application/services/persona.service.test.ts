import 'reflect-metadata';
import { PersonaService } from '../../../src/application/services/persona.service';
import { IPersonaRepository } from '../../../src/domain/interfaces/IPersonaRepository';
import { Persona } from '../../../src/domain/entities/persona.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('PersonaService', () => {
    let service: PersonaService;
    let mockRepository: jest.Mocked<IPersonaRepository>;

    beforeEach(() => {
        mockRepository = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            findByMail: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new PersonaService(mockRepository);
    });

    it('should create a persona successfully', async () => {
        const personaData = {
            cuil: '20123456789',
            nombre: 'Juan',
            apellido: 'Perez',
            mail: 'juan@test.com',
            celular: '3511234567',
        };
        const newPersona = Persona.create(
            personaData.cuil,
            personaData.nombre,
            personaData.apellido,
            personaData.mail,
            personaData.celular
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.findByMail.mockResolvedValue(null);
        mockRepository.create.mockResolvedValue(newPersona);

        const result = await service.create(
            personaData.cuil,
            personaData.nombre,
            personaData.apellido,
            personaData.mail,
            personaData.celular
        );

        expect(result).toBeInstanceOf(Persona);
        expect(result.cuil).toBe(personaData.cuil);
        expect(mockRepository.create).toHaveBeenCalled();
    });

    it('should throw error if persona already exists on create (by CUIL)', async () => {
        const personaData = {
            cuil: '20123456789',
            nombre: 'Juan',
            apellido: 'Perez',
            mail: 'juan@test.com',
            celular: '3511234567',
        };
        const existingPersona = Persona.create(
            personaData.cuil,
            personaData.nombre,
            personaData.apellido,
            personaData.mail,
            personaData.celular
        );

        mockRepository.findByPk.mockResolvedValue(existingPersona);

        await expect(
            service.create(
                personaData.cuil,
                personaData.nombre,
                personaData.apellido,
                personaData.mail,
                personaData.celular
            )
        ).rejects.toThrow(AppError);
    });

    it('should throw error if persona already exists on create (by Mail)', async () => {
        const personaData = {
            cuil: '20123456789',
            nombre: 'Juan',
            apellido: 'Perez',
            mail: 'juan@test.com',
            celular: '3511234567',
        };
        const existingPersona = Persona.create(
            '20987654321', // Different CUIL
            'Other',
            'Person',
            personaData.mail,
            '11111111'
        );

        mockRepository.findByPk.mockResolvedValue(null);
        mockRepository.findByMail.mockResolvedValue(existingPersona);

        await expect(
            service.create(
                personaData.cuil,
                personaData.nombre,
                personaData.apellido,
                personaData.mail,
                personaData.celular
            )
        ).rejects.toThrow(AppError);
    });
});
