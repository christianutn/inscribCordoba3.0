/**
 * Represents a Rol (Role) for a user in the system.
 */
export class Rol {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the Rol.
     * @param nombre Name or description of the Rol.
     */
    private constructor(
        public readonly cod: string,
        public readonly nombre: string
    ) { }

    /**
     * Creates a new instance of Rol.
     * @param cod Unique code for the Rol.
     * @param nombre Name or description of the Rol.
     * @returns A new instance of Rol.
     */
    static create(cod: string, nombre: string): Rol {
        return new Rol(cod, nombre);
    }
}
