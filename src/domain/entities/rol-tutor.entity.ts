/**
 * Represents a RolTutor (Tutor Role) in the system.
 */
export class RolTutor {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the RolTutor.
     * @param nombre Name of the RolTutor.
     */
    private constructor(
        public readonly cod: string,
        public readonly nombre: string | null
    ) { }

    /**
     * Creates a new instance of RolTutor.
     * @param cod Unique code for the RolTutor.
     * @param nombre Name of the RolTutor.
     * @returns A new instance of RolTutor.
     */
    static create(cod: string, nombre: string | null): RolTutor {
        return new RolTutor(cod, nombre);
    }
}
