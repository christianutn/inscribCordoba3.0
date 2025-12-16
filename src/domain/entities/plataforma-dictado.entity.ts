/**
 * Represents a PlataformaDictado (Teaching Platform) in the system.
 */
export class PlataformaDictado {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the PlataformaDictado.
     * @param nombre Name of the PlataformaDictado.
     * @param esVigente Indicates if the PlataformaDictado is currently active.
     */
    private constructor(
        public readonly cod: string,
        public readonly nombre: string | null,
        public readonly esVigente: boolean | null
    ) { }

    /**
     * Creates a new instance of PlataformaDictado.
     * @param cod Unique code for the PlataformaDictado.
     * @param nombre Name of the PlataformaDictado.
     * @param esVigente Indicates if the PlataformaDictado is currently active.
     * @returns A new instance of PlataformaDictado.
     */
    static create(cod: string, nombre: string | null, esVigente: boolean | null): PlataformaDictado {
        return new PlataformaDictado(cod, nombre, esVigente);
    }
}
