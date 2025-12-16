import { inject, injectable } from 'tsyringe';
import { ITutorRepository } from '../../domain/interfaces/ITutorRepository';
import { IPersonaRepository } from '../../domain/interfaces/IPersonaRepository';
import { IAreaRepository } from '../../domain/interfaces/IAreaRepository';
import { CreateTutorDto } from '../dtos/tutor/CreateTutorDto';
import { Tutor } from '../../domain/entities/tutor.entity';
import { Persona } from '../../domain/entities/persona.entity';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class TutorService {
    constructor(
        @inject('ITutorRepository')
        private readonly tutorRepository: ITutorRepository,
        @inject('IPersonaRepository')
        private readonly personaRepository: IPersonaRepository,
        @inject('IAreaRepository')
        private readonly areaRepository: IAreaRepository
    ) { }

    /**
     * Creates a new Tutor.
     * Ensures Persona exists (creates or updates it) and Area exists.
     * Checks if Tutor already exists.
     * @param dto Data for creating tutor.
     * @returns The created Tutor.
     */
    async create(dto: CreateTutorDto): Promise<Tutor> {
        // 1. Check if Tutor already exists
        const existingTutor = await this.tutorRepository.findByCuil(dto.cuil);
        if (existingTutor) {
            throw new AppError('El tutor ya existe.', 409);
        }

        // 2. Validate Area existence
        const area = await this.areaRepository.findByCod(dto.areaId);
        if (!area) {
            throw new AppError('El área especificada no existe.', 404);
        }

        // 3. Handle Persona (Create or Update)
        // Similar logic to UsuarioService
        const existingPersona = await this.personaRepository.findByPk(dto.cuil);

        const personaEntity = Persona.create(
            dto.cuil,
            dto.nombre,
            dto.apellido,
            dto.mail || null,
            dto.celular || null
        );

        if (existingPersona) {
            await this.personaRepository.update(personaEntity);
        } else {
            await this.personaRepository.create(personaEntity);
        }

        // 4. Create Tutor
        const tutor = new Tutor(personaEntity, area, dto.esReferente);
        return this.tutorRepository.create(tutor);
    }

    async getAll(): Promise<Tutor[]> {
        return this.tutorRepository.findAll();
    }
}
