/**
 * Represents a Persona (Person) in the system.
 */
export class Persona {
    /**
     * Private constructor to enforce creation via static method.
     * @param cuil Unique CUIL of the Persona.
     * @param nombre First name of the Persona.
     * @param apellido Last name of the Persona.
     * @param mail Email address of the Persona.
     * @param celular Cellphone number of the Persona.
     */
    constructor(
        public readonly cuil: string,
        public readonly nombre: string,
        public readonly apellido: string,
        public readonly mail: string | null,
        public readonly celular: string | null
    ) { }

    /**
     * Creates a new instance of Persona.
     * @param cuil Unique CUIL of the Persona.
     * @param nombre First name of the Persona.
     * @param apellido Last name of the Persona.
     * @param mail Email address of the Persona.
     * @param celular Cellphone number of the Persona.
     * @returns A new instance of Persona.
     */
    static create(
        cuil: string,
        nombre: string,
        apellido: string,
        mail: string | null,
        celular: string | null
    ): Persona {
        return new Persona(cuil, nombre, apellido, mail, celular);
    }
}
