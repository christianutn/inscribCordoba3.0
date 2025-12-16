import { inject, injectable } from 'tsyringe';
import { IEncryptionService } from '../../domain/interfaces/IEncryptionService';
import { IUsuarioRepository } from '../../domain/interfaces/IUsuarioRepository';
import { IPersonaRepository } from '../../domain/interfaces/IPersonaRepository';
import { CreateUsuarioDto } from '../dtos/usuario/CreateUsuarioDto';
import { Usuario } from '../../domain/entities/usuario.entity';
import { Persona } from '../../domain/entities/persona.entity';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class UsuarioService {
    constructor(
        @inject('IUsuarioRepository')
        private readonly usuarioRepository: IUsuarioRepository,
        @inject('IEncryptionService')
        private readonly encryptionService: IEncryptionService,
        @inject('PersonaRepository')
        private readonly personaRepository: IPersonaRepository
    ) { }

    /**
     * Creates a new user.
     * Ensures the associated Persona exists or is updated before creating the user.
     * Hashes the password before creating the entity.
     * @param dto Data transfer object containing user and persona details.
     * @returns The created Usuario entity.
     */
    async create(dto: CreateUsuarioDto): Promise<Usuario> {
        // 0. Check if user already exists
        const existingUser = await this.usuarioRepository.findByCuil(dto.cuil);
        if (existingUser) {
            throw new AppError('El usuario ya existe.', 409);
        }

        // 1. Handle Persona (Create or Update)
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

        // 2. Handle Usuario
        const hashedPassword = await this.encryptionService.hash(dto.contrasenia);

        const usuario = Usuario.create(
            dto.cuil,
            hashedPassword,
            dto.rol,
            dto.area || null,
            dto.activo !== undefined ? dto.activo : true
        );

        return this.usuarioRepository.create(usuario);
    }

    /**
     * Validates user credentials.
     * @param cuil The user's CUIL.
     * @param plainPassword The plain text password to validate.
     * @returns True if credentials are valid, false otherwise.
     */
    async validarCredenciales(cuil: string, plainPassword: string): Promise<boolean> {
        const usuario = await this.usuarioRepository.findByCuil(cuil);
        if (!usuario) {
            return false;
        }

        return this.encryptionService.compare(plainPassword, usuario.contrasenia);
    }

    /**
     * Finds a user by CUIL.
     * @param cuil The user's CUIL.
     * @returns The user if found, null otherwise.
     */
    async findByCuil(cuil: string): Promise<Usuario | null> {
        return this.usuarioRepository.findByCuil(cuil);
    }

    async getAll(): Promise<Usuario[]> {
        return this.usuarioRepository.findAll();
    }
}
