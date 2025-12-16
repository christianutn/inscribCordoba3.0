/**
 * Represents a CategoriaChatbot.
 */
export class CategoriaChatbot {
    /**
     * Private constructor to enforce creation via static method.
     * @param id Unique identifier for the CategoriaChatbot.
     * @param nombre Name of the CategoriaChatbot.
     */
    private constructor(
        public readonly id: number,
        public readonly nombre: string
    ) { }

    /**
     * Creates a new instance of CategoriaChatbot.
     * @param id Unique identifier.
     * @param nombre Name.
     * @returns A new instance of CategoriaChatbot.
     */
    static create(id: number, nombre: string): CategoriaChatbot {
        return new CategoriaChatbot(id, nombre);
    }
}
