/**
 * Represents a Tipo de Certificacion.
 */
export class TipoCertificacion {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the TipoCertificacion.
     * @param descripcion Description of the TipoCertificacion.
     */
    private constructor(
        public readonly cod: string,
        public readonly descripcion: string
    ) { }

    /**
     * Creates a new instance of TipoCertificacion.
     * @param cod Unique code for the TipoCertificacion.
     * @param descripcion Description of the TipoCertificacion.
     * @returns A new instance of TipoCertificacion.
     */
    static create(cod: string, descripcion: string): TipoCertificacion {
        return new TipoCertificacion(cod, descripcion);
    }
}
