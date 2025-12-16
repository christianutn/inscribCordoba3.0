/**
 * Represents an EstadoNotaAutorizacion (Authorization Note State) in the system.
 */
export class EstadoNotaAutorizacion {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the EstadoNotaAutorizacion.
     * @param nombre Name of the EstadoNotaAutorizacion.
     */
    private constructor(
        public readonly cod: string,
        public readonly nombre: string
    ) { }

    /**
     * Creates a new instance of EstadoNotaAutorizacion.
     * @param cod Unique code for the EstadoNotaAutorizacion.
     * @param nombre Name of the EstadoNotaAutorizacion.
     * @returns A new instance of EstadoNotaAutorizacion.
     */
    static create(cod: string, nombre: string): EstadoNotaAutorizacion {
        return new EstadoNotaAutorizacion(cod, nombre);
    }
}
