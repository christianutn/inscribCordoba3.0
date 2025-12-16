/**
 * Represents a TipoCapacitacion (Training Type) in the system.
 */
export class TipoCapacitacion {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the TipoCapacitacion.
     * @param nombre Name of the TipoCapacitacion.
     * @param esVigente Indicates if the TipoCapacitacion is currently active.
     */
    private constructor(
        public readonly cod: string,
        public readonly nombre: string | null,
        public readonly esVigente: boolean | null
    ) { }

    /**
     * Creates a new instance of TipoCapacitacion.
     * @param cod Unique code for the TipoCapacitacion.
     * @param nombre Name of the TipoCapacitacion.
     * @param esVigente Indicates if the TipoCapacitacion is currently active.
     * @returns A new instance of TipoCapacitacion.
     */
    static create(cod: string, nombre: string | null, esVigente: boolean | null): TipoCapacitacion {
        return new TipoCapacitacion(cod, nombre, esVigente);
    }
}
