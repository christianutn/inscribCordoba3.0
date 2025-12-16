/**
 * Represents an Area within a Ministerio.
 */
export class Area {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the Area.
     * @param nombre Name of the Area.
     * @param ministerio Code of the Ministerio this Area belongs to.
     * @param esVigente Indicates if the Area is currently active.
     */
    private constructor(
        public readonly cod: string,
        public readonly nombre: string | null,
        public readonly ministerio: string | null,
        public readonly esVigente: boolean | null
    ) { }

    /**
     * Creates a new instance of Area.
     * @param cod Unique code for the Area.
     * @param nombre Name of the Area.
     * @param ministerio Code of the Ministerio this Area belongs to.
     * @param esVigente Indicates if the Area is currently active.
     * @returns A new instance of Area.
     */
    static create(
        cod: string,
        nombre: string | null,
        ministerio: string | null,
        esVigente: boolean | null
    ): Area {
        return new Area(cod, nombre, ministerio, esVigente);
    }
}
