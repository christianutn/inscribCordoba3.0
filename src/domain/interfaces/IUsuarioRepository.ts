import { Usuario } from '../entities/usuario.entity';

export interface IUsuarioRepository {
    /**
     * Saves a new Usuario entity.
     * @param usuario The Usuario entity to save.
     * @returns A promise that resolves to the saved Usuario.
     */
    create(usuario: Usuario): Promise<Usuario>;

    /**
     * Finds a Usuario by its CUIL.
     * @param cuil The CUIL to search for.
     * @returns A promise that resolves to the Usuario if found, or null otherwise.
     */
    findByCuil(cuil: string): Promise<Usuario | null>;

    findAll(): Promise<Usuario[]>;
}
