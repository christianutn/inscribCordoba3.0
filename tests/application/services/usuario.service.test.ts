import 'reflect-metadata';
import { UsuarioService } from '../../../src/application/services/usuario.service';
import { IUsuarioRepository } from '../../../src/domain/interfaces/IUsuarioRepository';
import { IEncryptionService } from '../../../src/domain/interfaces/IEncryptionService';
import { IPersonaRepository } from '../../../src/domain/interfaces/IPersonaRepository';
import { CreateUsuarioDto } from '../../../src/application/dtos/usuario/CreateUsuarioDto';

describe('UsuarioService', () => {
    let usuarioService: UsuarioService;
    let mockUsuarioRepository: jest.Mocked<IUsuarioRepository>;
    let mockEncryptionService: jest.Mocked<IEncryptionService>;
    let mockPersonaRepository: jest.Mocked<IPersonaRepository>;

    beforeEach(() => {
        mockUsuarioRepository = {
            create: jest.fn(),
            findByCuil: jest.fn(),
        } as any;
        mockEncryptionService = {
            hash: jest.fn(),
            compare: jest.fn(),
        } as any;
        mockPersonaRepository = {
            create: jest.fn(),
            update: jest.fn(),
            findByPk: jest.fn(),
        } as any;

        usuarioService = new UsuarioService(
            mockUsuarioRepository,
            mockEncryptionService,
            mockPersonaRepository
        );
    });

    describe('create', () => {
        it('should hash password and create persona (if not exists) before saving usuario', async () => {
            // Arrange
            const dto: CreateUsuarioDto = {
                cuil: '20123456789',
                contrasenia: 'plainPassword123',
                rol: 'ADMIN',
                area: 'AREA1',
                activo: true,
                nombre: 'Juan',
                apellido: 'Perez',
                mail: 'juan@test.com',
                celular: '123456789'
            };
            const hashedPassword = 'hashedPassword123';

            mockEncryptionService.hash.mockResolvedValue(hashedPassword);
            mockUsuarioRepository.create.mockImplementation(async (u) => u);
            mockPersonaRepository.findByPk.mockResolvedValue(null); // Persona does not exist
            mockPersonaRepository.create.mockImplementation(async (p) => p);

            // Act
            await usuarioService.create(dto);

            // Assert
            // 1. Verify Persona creation
            expect(mockPersonaRepository.findByPk).toHaveBeenCalledWith(dto.cuil);
            expect(mockPersonaRepository.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    cuil: dto.cuil,
                    nombre: dto.nombre,
                    apellido: dto.apellido
                })
            );

            // 2. Verify Password Hashing
            expect(mockEncryptionService.hash).toHaveBeenCalledWith(dto.contrasenia);

            // 3. Verify Usuario creation with hashed password
            expect(mockUsuarioRepository.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    _cuil: dto.cuil,
                    _contrasenia: hashedPassword
                })
            );
        });

        it('should update persona if it already exists', async () => {
            // Arrange
            const dto: CreateUsuarioDto = {
                cuil: '20123456789',
                contrasenia: 'plainPassword123',
                rol: 'ADMIN',
                area: 'AREA1',
                activo: true,
                nombre: 'Juan',
                apellido: 'Perez',
                mail: 'juan@test.com',
                celular: '123456789'
            };
            const hashedPassword = 'hashedPassword123';

            mockEncryptionService.hash.mockResolvedValue(hashedPassword);
            mockUsuarioRepository.create.mockImplementation(async (u) => u);
            mockPersonaRepository.findByPk.mockResolvedValue({ cuil: dto.cuil } as any); // Persona exists
            mockPersonaRepository.update.mockImplementation(async (p) => p);

            // Act
            await usuarioService.create(dto);

            // Assert
            expect(mockPersonaRepository.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    cuil: dto.cuil,
                    nombre: dto.nombre
                })
            );
            expect(mockPersonaRepository.create).not.toHaveBeenCalled();
        });
    });
});
