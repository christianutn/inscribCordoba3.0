/**
 * Represents a Department entity.
 */
export class Departamento {
    /**
     * Creates an instance of Departamento.
     * @param id The unique identifier of the department.
     * @param nombre The name of the department.
     */
    private constructor(
        public id: number,
        public nombre: string,
    ) { }

    /**
     * Creates a new instance of Departamento.
     * @param id The unique identifier of the department.
     * @param nombre The name of the department.
     * @returns A new instance of Departamento.
     */
    static create(id: number, nombre: string): Departamento {
        return new Departamento(id, nombre);
    }
}
