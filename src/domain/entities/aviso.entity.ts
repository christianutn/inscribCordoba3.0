/**
 * Represents an Aviso (Notice/Announcement).
 */
export class Aviso {
    /**
     * Private constructor to enforce creation via static method.
     * @param id Unique identifier.
     * @param titulo Title of the notice.
     * @param contenido Content or body of the notice.
     * @param icono Icon identifier.
     * @param visible Visibility status.
     * @param createdAt Creation date.
     */
    private constructor(
        public readonly id: number,
        public readonly titulo: string,
        public readonly contenido: string,
        public readonly icono: string,
        public readonly visible: boolean,
        public readonly createdAt: Date
    ) { }

    /**
     * Creates a new instance of Aviso.
     * @param id Unique identifier.
     * @param titulo Title.
     * @param contenido Content.
     * @param icono Icon.
     * @param visible Visibility status.
     * @param createdAt Creation date.
     * @returns A new instance of Aviso.
     */
    static create(
        id: number,
        titulo: string,
        contenido: string,
        icono: string,
        visible: boolean,
        createdAt: Date
    ): Aviso {
        return new Aviso(id, titulo, contenido, icono, visible, createdAt);
    }
}
