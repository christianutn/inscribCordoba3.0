import { Persona } from './persona.entity';

/**
 * Represents a User in the system.
 * This is a rich anemic class with private properties and getters.
 */
export class Usuario {
    private constructor(
        private readonly _cuil: string,
        private readonly _contrasenia: string,
        private readonly _rol: string,
        private readonly _area: string | null,
        private readonly _activo: boolean,
        private readonly _persona: Persona | null = null
    ) { }

    /**
     * Creates a new Usuario instance.
     * @param cuil The user's CUIL.
     * @param contrasenia The user's hashed password.
     * @param rol The user's role code.
     * @param area The user's area code (optional).
     * @param activo Whether the user is active (default true).
     * @returns A new Usuario instance.
     */
    public static create(
        cuil: string,
        contrasenia: string,
        rol: string,
        area: string | null = null,
        activo: boolean = true
    ): Usuario {
        return new Usuario(cuil, contrasenia, rol, area, activo);
    }

    /**
     * Restores a Usuario instance from persistence.
     * @param cuil The user's CUIL.
     * @param contrasenia The user's hashed password.
     * @param rol The user's role code.
     * @param area The user's area code.
     * @param activo Whether the user is active.
     * @param persona Associated Persona entity.
     * @returns A restored Usuario instance.
     */
    public static restore(
        cuil: string,
        contrasenia: string,
        rol: string,
        area: string | null,
        activo: boolean,
        persona: Persona | null = null
    ): Usuario {
        return new Usuario(cuil, contrasenia, rol, area, activo, persona);
    }

    get cuil(): string {
        return this._cuil;
    }

    get contrasenia(): string {
        return this._contrasenia;
    }

    get rol(): string {
        return this._rol;
    }

    get area(): string | null {
        return this._area;
    }

    get activo(): boolean {
        return this._activo;
    }

    get persona(): Persona | null {
        return this._persona;
    }


}
