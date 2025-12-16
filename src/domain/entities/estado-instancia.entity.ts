/**
 * Represents an EstadoInstancia (Instance State) in the system.
 */
export class EstadoInstancia {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the EstadoInstancia.
     * @param descripcion Description of the EstadoInstancia.
     */
    private constructor(
        public readonly cod: string,
        public readonly descripcion: string | null
    ) { }

    /**
     * Creates a new instance of EstadoInstancia.
     * @param cod Unique code for the EstadoInstancia.
     * @param descripcion Description of the EstadoInstancia.
     * @returns A new instance of EstadoInstancia.
     */
    static create(cod: string, descripcion: string | null): EstadoInstancia {
        return new EstadoInstancia(cod, descripcion);
    }
}
