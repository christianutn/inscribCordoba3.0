/**
 * Represents an Area Tematica.
 */
export class AreaTematica {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the AreaTematica.
     * @param descripcion Description of the AreaTematica.
     */
    private constructor(
        public readonly cod: string,
        public readonly descripcion: string
    ) { }

    /**
     * Creates a new instance of AreaTematica.
     * @param cod Unique code for the AreaTematica.
     * @param descripcion Description of the AreaTematica.
     * @returns A new instance of AreaTematica.
     */
    static create(cod: string, descripcion: string): AreaTematica {
        return new AreaTematica(cod, descripcion);
    }
}
