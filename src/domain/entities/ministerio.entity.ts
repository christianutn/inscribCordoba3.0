import { Area } from './area.entity';

/**
 * Represents a Ministerio (Ministry) in the system.
 */
export class Ministerio {
    /**
     * Private constructor to enforce creation via static method.
     * @param cod Unique code for the Ministerio.
     * @param nombre Name of the Ministerio.
     * @param esVigente Indicates if the Ministerio is currently active.
     * @param areas List of Areas belonging to this Ministerio.
     */
    private constructor(
        public readonly cod: string,
        public readonly nombre: string | null,
        public readonly esVigente: boolean | null,
        public readonly areas: Area[] = []
    ) { }

    /**
     * Creates a new instance of Ministerio.
     * @param cod Unique code for the Ministerio.
     * @param nombre Name of the Ministerio.
     * @param esVigente Indicates if the Ministerio is currently active.
     * @param areas Optional list of Areas belonging to this Ministerio.
     * @returns A new instance of Ministerio.
     */
    static create(cod: string, nombre: string | null, esVigente: boolean | null, areas: Area[] = []): Ministerio {
        return new Ministerio(cod, nombre, esVigente, areas);
    }
}
