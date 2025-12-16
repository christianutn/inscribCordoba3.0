/**
 * Represents an EstadoCurso (Course State) in the system.
 */
export class EstadoCurso {
    /**
     * Private constructor to enforce creation via static method.
     * @param codigo Unique code for the EstadoCurso.
     * @param descripcion Description of the EstadoCurso.
     */
    private constructor(
        public readonly codigo: string,
        public readonly descripcion: string
    ) { }

    /**
     * Creates a new instance of EstadoCurso.
     * @param codigo Unique code for the EstadoCurso.
     * @param descripcion Description of the EstadoCurso.
     * @returns A new instance of EstadoCurso.
     */
    static create(codigo: string, descripcion: string): EstadoCurso {
        return new EstadoCurso(codigo, descripcion);
    }
}
