/**
 * Represents a Perfil (Profile) for a user in the system.
 */
export class Perfil {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the Perfil.
     * @param descripcion Description of the Perfil.
     */
    private constructor(
        public readonly cod: string,
        public readonly descripcion: string
    ) { }

    /**
     * Creates a new instance of Perfil.
     * @param cod Unique code for the Perfil.
     * @param descripcion Description of the Perfil.
     * @returns A new instance of Perfil.
     */
    static create(cod: string, descripcion: string): Perfil {
        return new Perfil(cod, descripcion);
    }
}
